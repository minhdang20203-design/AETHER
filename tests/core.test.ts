import { describe, it, expect } from 'vitest';
import { computeFeature, toWidthUnits, componentMedian, frameQuality, NormLandmark } from '../src/ml/features';
import { predict, minVotesFor, calibrate, similarPairs, suspicious, Sample } from '../src/ml/knn';
import { computeMetrics, UNKNOWN } from '../src/ml/metrics';
import { SpellController } from '../src/control';
import { coverTransform, project } from '../src/project';
import { Director } from '../src/vfx/cinema';

// Bộ mốc chuẩn tổng hợp — CHỈ dùng kiểm thử kỹ thuật, không phải dữ liệu tay thật.
function synthHand(): NormLandmark[] {
  const pts: NormLandmark[] = [{ x: 0.5, y: 0.8, z: 0 }];
  const bases = [[-0.08, -0.05], [-0.04, -0.12], [0, -0.13], [0.04, -0.12], [0.07, -0.1]];
  for (let f = 0; f < 5; f++) {
    for (let j = 1; j <= 4; j++) {
      pts.push({ x: 0.5 + bases[f][0] * (1 + 0.35 * (j - 1)), y: 0.8 + bases[f][1] * j * 0.9, z: -0.01 * j + 0.002 * f });
    }
  }
  return pts;
}

describe('T06 · đặc trưng', () => {
  const lms = synthHand();
  const raw = toWidthUnits(lms, 1280, 720);
  it('F0/F05/F1 có 63 chiều, F2 có 78 chiều, không NaN', () => {
    for (const [id, d] of [['F0', 63], ['F05', 63], ['F1', 63], ['F2', 78]] as const) {
      const v = computeFeature(raw, id)!;
      expect(v).toHaveLength(d);
      expect(v.every(Number.isFinite)).toBe(true);
    }
  });
  it('F1 và F2 bất biến khi tịnh tiến và phóng đại đồng nhất', () => {
    const moved = raw.map((v, i) => (v * 1.7) + (i % 3 === 0 ? 0.11 : i % 3 === 1 ? -0.07 : 0.02));
    for (const id of ['F1', 'F2'] as const) {
      const a = computeFeature(raw, id)!, b = computeFeature(moved, id)!;
      a.forEach((x, i) => expect(b[i]).toBeCloseTo(x, 6));
    }
    // F0 thì đổi — đúng như kỳ vọng của phép đối chứng
    expect(computeFeature(moved, 'F0')![0]).not.toBeCloseTo(computeFeature(raw, 'F0')![0], 3);
  });
  it('F3 không đổi khi xoay, dịch, phóng to và lật tay trái/phải', () => {
    const a = computeFeature(raw, 'F3')!;
    expect(a).toHaveLength(25);
    const th = 0.6, k = 1.8, flip = -1;
    const m = raw.slice();
    for (let i = 0; i < 21; i++) {
      const x = raw[3 * i] * flip, y = raw[3 * i + 1];
      m[3 * i] = k * (x * Math.cos(th) - y * Math.sin(th)) + 0.2;
      m[3 * i + 1] = k * (x * Math.sin(th) + y * Math.cos(th)) - 0.1;
      m[3 * i + 2] = k * raw[3 * i + 2] + 0.05;
    }
    computeFeature(m, 'F3')!.forEach((v, i) => expect(v).toBeCloseTo(a[i], 6));
  });
  it('mẫu suy biến trả null thay vì NaN', () => {
    const flat = new Array(63).fill(0.3);
    expect(computeFeature(flat, 'F1')).toBeNull();
    const bad = raw.slice(); bad[10] = NaN;
    expect(computeFeature(bad, 'F2')).toBeNull();
  });
  it('trung vị từng thành phần', () => {
    expect(componentMedian([[1, 9], [3, 1], [2, 5]])).toEqual([2, 5]);
  });
  it('kiểm tra chất lượng: tay quá xa bị loại', () => {
    const small = lms.map((p) => ({ x: 0.5 + (p.x - 0.5) * 0.3, y: 0.5 + (p.y - 0.8) * 0.3, z: p.z }));
    expect(frameQuality(small, 1280, 720).issue).toBe('tooFar');
    expect(frameQuality(lms, 1280, 720).issue).toBe('ok');
  });
});

const s1 = (id: string, label: string, x: number): Sample => ({ id, label, vec: [x] });

describe('T07 · KNN bỏ phiếu và từ chối', () => {
  it('ngưỡng 70% làm tròn lên', () => {
    expect(minVotesFor(3)).toBe(3);
    expect(minVotesFor(5)).toBe(4);
    expect(minVotesFor(7)).toBe(5);
  });
  it('ca 1: 3 phiếu A, 2 phiếu B → từ chối vì thiếu phiếu', () => {
    const S = [s1('a1', 'A', 1), s1('a2', 'A', 2), s1('a3', 'A', 4), s1('b1', 'B', 3), s1('b2', 'B', 5), s1('b3', 'B', 6)];
    const p = predict(S, [0], 5, minVotesFor(5), null);
    expect(p.top).toBe('A');
    expect(p.votes).toBe(3);
    expect(p.voteTable).toEqual([['A', 3], ['B', 2]]);
    expect(p.status).toBe('rejected');
    expect(p.reason).toBe('votes');
  });
  it('ca 2: 5/5 phiếu B nhưng khoảng cách trung bình 88 > 2 → từ chối', () => {
    const S = [1, 2, 3, 4, 5].map((x) => s1('a' + x, 'A', x)).concat([10, 11, 12, 13, 14].map((x) => s1('b' + x, 'B', x)));
    const p = predict(S, [100], 5, minVotesFor(5), 2);
    expect(p.votes).toBe(5);
    expect(p.meanDist).toBeCloseTo(88, 9);
    expect(p.reason).toBe('distance');
  });
  it('hòa phiếu → chưa xác định; khoảng cách bằng nhau xếp theo mã mẫu', () => {
    const S = [s1('b', 'B', 1), s1('a', 'A', -1)];
    const p = predict(S, [0], 2, 1, null);
    expect(p.reason).toBe('tie');
    expect(p.neighbors.map((n) => n.id)).toEqual(['a', 'b']);
  });
  it('hiệu chỉnh được với 3 lượt mỗi lớp, thiếu hơn thì báo chưa đủ', () => {
    const S = [1, 2, 3].map((x) => s1('a' + x, 'A', x)).concat([10, 11, 12].map((x) => s1('b' + x, 'B', x)));
    expect(calibrate(S, 3).status).toBe('calibrated');
    expect(calibrate(S.slice(1), 3).why).toBe('perClass');
  });
});

describe('Ngưỡng riêng từng lớp', () => {
  const S = [0, 0.001, 0.002].map((x) => s1('a' + x, 'A', x)).concat([10, 10.001, 10.002].map((x) => s1('b' + x, 'B', x)));
  it('mẫu gần trùng nhau: rung nhẹ vẫn nhận, tư thế nằm xa bị từ chối, trần được áp dụng', () => {
    const c = calibrate(S, 3);
    expect(c.limits.A).toBeCloseTo(7, 1);
    expect(predict(S, [0.3], 3, 2, c.limits).label).toBe('A');
    expect(predict(S, [-9], 3, 2, c.limits).reason).toBe('distance');
    expect(calibrate(S, 3, 1).limits.A).toBe(1);
  });
  it('phát hiện hai cử chỉ trùng nhau và lượt gán nhầm', () => {
    expect(similarPairs(S, 3)).toEqual([]);
    const dup = [...S, ...[0.0005, 0.0015, 0.0025].map((x) => s1('c' + x, 'C', x))];
    expect(similarPairs(dup, 3).map((p) => p.a + p.b)).toEqual(['AC']);
    const wrong = [...S, s1('x', 'A', 10.0005)];
    expect([...suspicious(wrong, 3)]).toEqual([['x', 'B']]);
  });
});

describe('T08 · luật thời gian', () => {
  it('kích hoạt đúng một lần ở 300 ms, mất tay cắt ≤150 ms, tắt hết sau 250 ms', () => {
    const c = new SpellController();
    const ev: any[] = [];
    for (const t of [0, 100, 200, 300, 400]) ev.push(...c.update(t, { hand: true, label: 'solaris' }));
    expect(ev.filter((e) => e.type === 'activate')).toEqual([{ type: 'activate', label: 'solaris', t: 300 }]);
    ev.length = 0;
    ev.push(...c.update(450, { hand: false, label: null }));
    for (let t = 466; t <= 900; t += 16) ev.push(...c.tick(t));
    const cut = ev.find((e) => e.type === 'cut');
    const end = ev.find((e) => e.type === 'end');
    expect(cut.t - 450).toBeLessThanOrEqual(150);
    expect(end.t - cut.t).toBeGreaterThanOrEqual(250);
    expect(end.t - cut.t).toBeLessThan(250 + 17);
  });
  it('đổi nhãn trước khi đủ thời gian đặt lại vòng chờ', () => {
    const c = new SpellController();
    const ev: any[] = [];
    ev.push(...c.update(0, { hand: true, label: 'solaris' }));
    ev.push(...c.update(100, { hand: true, label: 'solaris' }));
    ev.push(...c.update(200, { hand: true, label: 'abyss' }));
    ev.push(...c.update(300, { hand: true, label: 'abyss' }));
    ev.push(...c.update(400, { hand: true, label: 'abyss' }));
    expect(ev).toHaveLength(0);
    ev.push(...c.update(500, { hand: true, label: 'abyss' }));
    expect(ev).toEqual([{ type: 'activate', label: 'abyss', t: 500 }]);
  });
  it('hai tay → dừng phép', () => {
    const c = new SpellController();
    for (const t of [0, 100, 200, 300]) c.update(t, { hand: true, label: 'solaris' });
    const ev = c.update(350, { hand: true, multi: true, label: null });
    ev.push(...c.tick(460));
    expect(ev.some((e) => e.type === 'cut' && (e as any).cause === 'multi')).toBe(true);
  });
  it('máy chậm (400 ms mỗi kết quả): phép vẫn giữ được, mất tay vẫn cắt', () => {
    const c = new SpellController();
    c.interval = 400;
    const ev: any[] = [];
    for (let t = 0; t <= 4000; t += 16) ev.push(...(t % 400 === 0 ? c.update(t, { hand: true, label: 'solaris' }) : c.tick(t)));
    expect(ev.map((e) => e.type)).toEqual(['activate']);
    ev.push(...c.update(4400, { hand: false, label: null }));
    for (let t = 4416; t < 4600; t += 16) ev.push(...c.tick(t));
    expect(ev.map((e) => e.type)).toEqual(['activate', 'cut']);
  });
  // Ghi lại rủi ro A của R0: xòe → nắm đi qua tư thế bị từ chối.
  const transition = (grace: boolean) => {
    const c = new SpellController({ graceEnabled: grace });
    const ev: any[] = [];
    for (const t of [0, 50, 100, 150, 200, 250, 300]) ev.push(...c.update(t, { hand: true, label: 'solaris' }));
    for (let t = 350; t <= 550; t += 50) { ev.push(...c.update(t, { hand: true, label: null })); ev.push(...c.tick(t + 25)); }
    for (let t = 600; t <= 1000; t += 50) ev.push(...c.update(t, { hand: true, label: 'abyss' }));
    return ev.map((e) => e.type);
  };
  it('không ân hạn: Solaris bị cắt rồi Abyss kích hoạt lại từ đầu', () => {
    expect(transition(false)).toEqual(['activate', 'cut', 'end', 'activate']);
  });
  it('có ân hạn: Solaris chuyển liên tục sang Abyss', () => {
    expect(transition(true)).toEqual(['activate', 'switch']);
  });
});

describe('T04 · phép chiếu cover + gương', () => {
  it('ví dụ trong VFX_SPEC', () => {
    const c = coverTransform(1280, 720, 360, 640);
    expect(c.s).toBeCloseTo(8 / 9, 12);
    expect(-c.ox).toBeCloseTo(388.888, 2);
    expect(project(0.5, 0.5, c, false).x).toBeCloseTo(180, 9);
    const back = project(0.6, 0.5, c, false);
    expect(back.x).toBeCloseTo(293.78, 2);
    expect(back.y).toBeCloseTo(320, 9);
    expect(project(0.6, 0.5, c, true).x).toBeCloseTo(66.22, 2);
  });
  it('khung ngang và video dọc', () => {
    const c = coverTransform(720, 1280, 844, 390);
    const p = project(0.5, 0.5, c, false);
    expect(p.x).toBeCloseTo(422, 9);
    expect(p.y).toBeCloseTo(195, 9);
  });
});

describe('T13 · bảng đối chứng chỉ số', () => {
  it('Accuracy 7/10, F1 A = 6/9, F1 B = 8/10, Macro F1 ≈ 73,33%, chấp nhận nhầm 1/4', () => {
    const E: { trueLabel: string; predicted: string | null }[] = [];
    const add = (t: string, p: string | null, n: number) => { for (let i = 0; i < n; i++) E.push({ trueLabel: t, predicted: p }); };
    add('A', 'A', 3); add('A', 'B', 1); add('A', null, 1);
    add('B', 'A', 1); add('B', 'B', 4);
    add(UNKNOWN, 'B', 1); add(UNKNOWN, null, 3);
    const m = computeMetrics(E, ['A', 'B']);
    expect(m.knownN).toBe(10);
    expect(m.accuracy).toBeCloseTo(0.7, 12);
    expect(m.knownRejectRate).toBeCloseTo(0.1, 12);
    expect(m.perClass[0].f1).toBeCloseTo(6 / 9, 12);
    expect(m.perClass[1].f1).toBeCloseTo(0.8, 12);
    expect(m.macroF1! * 100).toBeCloseTo(73.333, 2);
    expect(m.unknownAcceptRate).toBeCloseTo(0.25, 12);
    expect(m.matrix).toEqual([[3, 1, 1], [1, 4, 0], [0, 1, 3]]);
  });
  it('tập rỗng → chưa đo (null), không phải 0', () => {
    const m = computeMetrics([], ['A', 'B']);
    expect(m.accuracy).toBeNull();
    expect(m.macroF1).toBeNull();
  });
});

describe('Dàn dựng: nạp, phóng, nổ', () => {
  const c = { x: 200, y: 500 };
  const run = (d: Director, ms: number, act: string | null, reduce = false) => { const q: string[] = []; for (let i = 0; i < ms / 10; i++) { d.step(0.01, act, c, 100, 390, 844, reduce); q.push(...d.cues); } return q; };
  it('giữ đủ rồi bỏ tay: phóng, va chạm, nổ đúng một lần rồi về nghỉ', () => {
    const d = new Director();
    expect(run(d, 2400, 'solaris').filter((x) => x === 'charged')).toHaveLength(1);
    const q = run(d, 3000, null);
    expect(q.filter((x) => x !== 'wave')).toEqual(['launch', 'impact', 'boom']);
    expect(d.phase).toBe('idle');
    expect(d.charge).toBe(0);
  });
  it('bỏ tay khi chưa nạp đầy: không nổ', () => {
    const d = new Director();
    run(d, 1500, 'solaris');
    expect(run(d, 2000, null)).toEqual([]);
  });
  it('giảm chuyển động: bỏ khung va chạm', () => {
    const d = new Director();
    run(d, 2400, 'abyss', true);
    expect(run(d, 3000, null, true).filter((x) => x !== 'wave')).toEqual(['launch', 'boom']);
  });
});
