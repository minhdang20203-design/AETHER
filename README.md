# AETHER · The Art of Intelligent Magic

基於機器學習之即時手勢辨識與3D魔法互動系統

A mobile web app that recognizes hand gestures in real time and turns them into 3D magic. You record your own gesture samples, and a KNN classifier learns from them on the device.

**Live app: https://minhdang20203-design.github.io/AETHER/**

Pipeline: camera → MediaPipe (21 hand landmarks) → F3 finger-shape features → KNN with rejection → timing rules → 3D effects (three.js)

| Spell | Gesture |
|---|---|
| Solaris | Open palm facing the camera |
| Abyss | Fist |
| Glacia | V sign (index and middle finger) |
| Voltaris | Index finger only |
| Ignis (optional) | Index and little finger up |
| Aqua (optional) | Little finger only |
| Sakura (optional) | Index, middle and ring finger up |
| Portal (optional) | OK sign |
| Custom | Any static pose you teach it, with any of the eight effects |

**Charge and release:** hold a pose for about 2 seconds while the 21 dots around your hand fill up. Then pull your hand out of view to launch the spell. It flies off and explodes.

**Flashing lights:** the release has one bright explosion. Turn on **Settings → Reduce motion** to remove the shaking, distortion, debris and impact frame, or turn sound off with the speaker button.

Optional spells are added in **AI Lab → Add gesture**, where each effect has a live preview. They need their own samples. More gestures make recognition harder, so add only the ones you use.

## 1. Using it on a phone

Nothing to install. Open the live app link in **Safari** (iPhone) or **Chrome** (Android) and allow camera access when asked.

- The interface starts in Traditional Chinese. Tap the language button at the top of the Home screen to switch to Vietnamese or English. The labels below are the English ones.
- Quick start: **AI Lab** → **Enable camera**, then follow the steps under the camera view: collect 3 samples each for at least two gestures, build the model, cast in the Studio.
- **Manage gestures and samples** (AI Lab) shows a drawing of every sample. Delete single samples, clear a gesture, add, edit or delete gestures. After any change, tap **Update the model and cast**.
- Give each gesture a clearly different pose. The app warns when two gestures are too similar, or when a sample looks more like another gesture.
- To change cameras, tap the **Front / Rear** button on the camera view in AI Lab or Studio. The choice is remembered.
- If a correct pose is often rejected, collect a few more samples at slightly different angles and update the model.
- Either hand works: left and right hands are converted to the same side.
- Collect and demo in the same place. Samples are stored per browser, so Safari, Chrome and the home-screen app may not share them.
- **Settings → Show debug info** displays FPS, detection rate, p50/p95 inference time, GPU/CPU, and activation, switch and cut counts.
- The status line on the AI Lab camera view shows live status: GPU/CPU, detections per second, inference time and number of hands. If detection still fails, turn on **Settings → Force CPU detection** and reload the page.
- After each session, use **Analytics → Export JSON backup** to keep your data. **Import backup** restores it.

## 2. Data collection protocol

Role, distance, session, feature, k and threshold are in **Advanced (for experiments)** at the bottom of the AI Lab.

| Step | Where | What to do |
|---|---|---|
| A1 | AI Lab · Train · Near | 5 Solaris, 5 Abyss. Lower your hand between trials. |
| A2 | New session · Train · Far | 5 Solaris, 5 Abyss, standing further away |
| – | Update model · F3 · k=3 | Try it in the Studio |
| A3 | Train | 5 near + 5 far each for Glacia and Voltaris, then update the model with k=5 |
| B | New session · Validation | 3 near + 2 far per class, plus 10 unknown poses (thumbs-up, half fist, ...) |
| – | Analytics · Offline comparison · Validation | Compare F0 / F05 / F1 / F2 / F3, k and the distance threshold. Pick a configuration, then update the model. |
| C | Analytics · Start test | Test the locked version. The app prompts poses in shuffled order. Do not tune the model on C and then report C again. |

To record a trial, choose a class, tap **Collect sample** on the camera view and hold the pose for about half a second until the green ring fills. Rejected trials are counted by reason.

## 3. Candidate revisions (R1–R3)

Each one is recorded only if the problem is actually observed on a phone, with before and after measured under the same conditions.

| ID | How to compare |
|---|---|
| R1 · Spell transition | Transition grace is on by default. Turn it off, change slowly from open palm to fist 10 times and note the `act / sw / cut` counts. Turn it on and repeat. |
| R2 · Normalization | In the offline comparison, compare F0, F1 and F3 in the Near and Far columns. F05 separates the effect of position from the effect of scale. |
| R3 · Unknown-pose rejection | Change the distance threshold (Off / ×0.75 / ×1 / ×1.5 / ×2) and compare the unknown-pose and rejection rates. Choose on Validation data, then confirm on C. |

## 4. Development

The `main` branch holds the built site. The source code is on the [`source`](https://github.com/minhdang20203-design/AETHER/tree/source) branch.

```bash
git clone -b source https://github.com/minhdang20203-design/AETHER.git
cd AETHER
npm install
npm test          # 26 tests: features, KNN, timing, projection, metrics
npm run dev       # http://localhost:5173, add ?sim=1 for simulated landmarks (dev only)
npm run build     # writes dist/
```

## 5. Notes and limitations

- **Privacy:** camera frames and hand landmarks are processed on the phone and never uploaded. Files are created only when you tap an export button. The microphone is not used.
- **Network:** the MediaPipe hand model (`models/hand_landmarker.task`, by Google) is served from this site. Offline use is not supported.
- **GPU or CPU:** the app starts on the GPU, compares it with the CPU on live frames, and keeps whichever one detects hands and runs faster on that phone.
- **Two hands:** detecting a second hand takes about twice as long, so the two-hand warning is only active on phones that are fast enough.
- **F3 features:** the hand is rotated upright, scaled by palm size and mirrored to one side, then described by 25 numbers: fingertip positions, how far each finger is extended, and gaps between fingertips.
- **Rejection threshold:** set per gesture, from 1.5× the spread of its own samples and 0.7× the distance to the nearest other gesture, with an upper cap. Poses that differ from a gesture only in the thumb (thumbs-up vs fist, four fingers vs open palm) are often not rejected. Add such a pose as its own gesture if you need it.
- **Results:** a model version shows "Not tested" until an independent test has been run on it. Results from `?sim=1` are simulated and must not be reported.
- The build ID appears at the bottom of the Home and Settings screens.
