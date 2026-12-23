(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[`zh-Hant-TW`,`vi`,`en`],t={"zh-Hant-TW":`繁體中文`,vi:`Tiếng Việt`,en:`English`},n={tagline:`以手勢喚醒魔法`,subtitle:`基於機器學習之即時手勢辨識與3D魔法互動系統`,nav_home:`首頁`,nav_studio:`魔法工坊`,nav_lab:`AI 實驗室`,nav_grimoire:`魔法圖鑑`,nav_analytics:`模型分析`,nav_studio_s:`工坊`,nav_lab_s:`實驗室`,nav_grimoire_s:`圖鑑`,nav_analytics_s:`分析`,settings:`設定`,back:`返回`,cta_first:`建立第一個手勢`,cta_cast:`開始施法`,stat_classes:`類別`,stat_trials:`樣本`,stat_model:`模型`,none:`尚無`,not_tested:`尚未測試`,test_acc:`測試準確率`,preview:`預覽`,enable_camera:`啟用相機`,stop_camera:`停止使用相機`,switch_camera:`切換前後鏡頭`,cam_front:`前鏡頭`,cam_back:`後鏡頭`,one_camera:`這台裝置只有一個相機`,privacy_title:`影像只在本機處理`,privacy_body:`相機畫面與手部座標只在這支手機上計算，不會上傳。只有你按下「匯出」時才會產生檔案。不使用麥克風。`,cam_starting:`正在開啟相機…`,cam_on:`相機已開啟`,cam_off:`相機未開啟`,err_insecure:`需要 HTTPS 才能使用相機。請用 Safari 或 Chrome 開啟 https:// 網址。`,err_unsupported:`此瀏覽器無法使用相機。請改用 Safari 或 Chrome。`,err_denied:`請允許使用相機後再試一次`,err_busy:`相機正被其他程式使用，請關閉後重試。`,err_notfound:`找不到相機。`,retry:`重試`,model_loading:`正在載入手部模型…`,model_error:`手部模型載入失敗`,model_ready:`手部模型就緒`,show_hand:`請將手放入畫面`,one_hand:`請只將一隻手放入畫面`,hold_pose:`請保持手勢`,coach_collect:`{pose}，按「收集樣本」並保持約 1 秒。每一筆之間把手放下（{c}）。`,coach_next:`下一步：收集 {c}`,coach_train:`下一步：建立模型並開始施法`,coach_studio:`前往魔法工坊施法`,coach_s3:`建立模型`,coach_s4:`施法`,detecting:`辨識準備中…`,lower_hand:`請放下手，再試一次`,too_far:`請將手靠近一點`,at_edge:`請把手移到畫面中央`,unrecognized:`無法辨識`,too_few_votes:`票數不足`,too_far_samples:`與已知樣本差異過大`,tie:`票數相同，未確定`,no_model:`尚未建立模型。請先到 AI 實驗室收集樣本。`,uncalibrated:`未完成校正`,ai_vision:`AI 視覺`,cinema:`電影模式`,votes:`得票數`,instant:`即時預測`,stable:`穩定法術`,infer_ms:`推論時間`,render_fps:`繪製 FPS`,detect_hz:`辨識頻率`,lab_title:`AI 實驗室`,choose_class:`選擇類別`,split:`用途`,split_train:`訓練`,split_validation:`驗證`,split_test:`測試`,distance:`距離`,near:`近`,far:`遠`,session:`階段`,new_session:`新階段`,collect:`收集樣本`,undo_last:`刪除上一筆`,valid_trials:`有效樣本`,rejected_trials:`被排除`,collecting:`收集中…`,saved_trial:`已儲存一筆樣本`,unknown_pose:`陌生手勢`,unknown_hint:`做一個不屬於任何法術的手勢（例如比讚、半握拳）。`,update_model:`更新模型`,k_label:`k 值`,feature_label:`特徵`,need_more:`每個類別至少需要 {n} 筆訓練樣本`,need_classes:`至少需要兩個類別`,model_saved:`已建立新版本：{v}`,back_to_original:`回到原模型`,add_gesture:`新增手勢`,gesture_name:`手勢名稱`,effect_template:`效果模板`,color:`顏色`,create:`建立`,cancel:`取消`,overlap_warn:`「{a}」容易被辨識成「{b}」（{n}）。請換一個手勢或多收集幾筆。`,pose_solaris:`五指張開，掌心朝向鏡頭`,pose_abyss:`握拳，拇指自然收起`,pose_glacia:`食指與中指比 V，其餘手指收起`,pose_voltaris:`只伸出食指`,pose_ignis:`伸出食指與小指，其餘收起`,sound:`音效`,charging:`蓄力中 {n}%`,release_tip:`蓄力完成！把手移開即可釋放`,pose_aqua:`只伸出小指`,pose_sakura:`伸出食指、中指、無名指`,pose_portal:`拇指與食指圈成 OK`,suggest_pose:`建議手勢`,spell_ignis:`烈焰指尖`,spell_aqua:`碧波水球`,spell_sakura:`櫻花旋舞`,spell_portal:`時空之門`,spell_solaris:`太陽核心`,spell_abyss:`虛空黑洞`,spell_glacia:`冰晶領域`,spell_voltaris:`雷電脈衝`,try_spell:`試用`,samples_n:`{n} 筆樣本`,analytics_title:`模型分析`,version:`版本`,versions:`版本紀錄`,set_active:`設為使用中`,active:`使用中`,start_test:`開始測試`,test_running:`測試中`,test_prompt:`請做出：`,test_progress:`第 {i} / {n} 筆`,test_done:`測試完成`,test_per_class:`每類次數`,test_unknown_n:`陌生手勢次數`,finish_early:`提早結束`,accuracy:`準確率`,macro_f1:`Macro F1`,unknown_accept:`陌生手勢誤觸率`,known_reject:`已知手勢拒絕率`,confusion:`混淆矩陣`,reject_col:`拒絕`,true_label:`真實`,predicted:`預測`,no_eval:`此版本尚未測試。`,experiments:`離線比較（同一批樣本）`,exp_note:`用「訓練」樣本建模，在所選用途的樣本上計算。不是正式測試結果。`,eval_on:`評估資料`,by_distance:`依距離`,not_enough_data:`資料不足`,dist_mult:`距離門檻倍率`,off:`關`,export_json:`匯出備份 JSON`,export_csv:`匯出樣本 CSV`,export_eval:`匯出測試 CSV`,import_json:`匯入備份`,perf:`效能紀錄`,perf_note:`在魔法工坊中自動記錄。`,activation_ms:`到施法時間`,lang:`語言`,quality:`畫質`,reduce_motion:`減少動態`,grace:`轉換緩衝（拒絕時暫留法術）`,detect_two:`偵測雙手（多手警告）`,debug_hud:`顯示除錯資訊`,storage:`本機資料`,persist_ok:`已取得持久儲存`,persist_no:`瀏覽器可能自動清除資料，請定期匯出備份`,delete_all:`刪除所有資料`,confirm_delete:`確定刪除所有樣本、模型與測試紀錄？此動作無法復原。`,build:`版本號`,save_failed:`儲存失敗，資料僅保留至本次操作結束`,webgl_off:`3D 無法使用，已切換為精簡模式`,quality_lite:`精簡`,quality_balanced:`平衡`,quality_ultra:`極致`,auto_down:`已自動降低畫質`,first_hint:`先在 AI 實驗室為每個手勢收集樣本，再按「更新模型」。`,offline_note:`首次開啟需要網路下載手部模型。`,calib_status:`校正狀態`,calibrated:`已校正`,delete:`刪除`,deps_warn:`將一併刪除依賴此類別的 {n} 個模型版本。`,trials_of:`{c}：{n} 筆`,manage:`管理手勢與樣本`,manage_short:`管理`,manage_tip:`點一個手勢可查看每筆樣本的圖示，刪除不好的樣本，或刪除整個手勢。`,edit_gesture:`編輯手勢`,delete_gesture:`刪除手勢`,save:`儲存`,deleted:`已刪除`,no_samples:`還沒有樣本。`,delete_gesture_q:`刪除「{c}」？`,delete_gesture_body:`會一併刪除 {n} 筆樣本，無法復原。`,delete_models_too:`同時刪除用過此手勢的 {n} 個模型版本與測試結果`,restore_tip:`內建法術之後可以再加回來（樣本需重新收集）。`,restore_builtin:`加回 {c}`,clear_samples:`清空樣本`,clear_samples_q:`清空「{c}」的樣本？`,clear_samples_body:`會刪除 {n} 筆樣本，手勢本身會保留。`,odd_tip:`標示 ⚠ 的樣本更像另一個手勢，建議刪除後重新收集。`,odd_warn:`有 {n} 筆樣本更像另一個手勢，建議刪除重收。`,pair_warn:`「{a}」和「{b}」太像，AI 無法分辨。請刪除其中一個，或換一個不同的手勢。`,trial_odd:`這一筆更像「{a}」而不是「{b}」。可按「刪除上一筆」重來。`,name_empty:`請輸入名稱`,name_dup:`已有同名手勢`,add_tip:`請選一個和現有手勢明顯不同的靜態手勢。`,advanced:`進階選項（實驗用）`,coach_s1:`收集手勢`,coach_own_pose:`做出你自己設計的手勢`,coach_update:`更新模型並施法`,coach_partial:`尚未足夠，暫不使用：{c}`,stale:`樣本已變更，或模型是舊版`,participant:`受試者代碼`,force_cpu:`強制使用 CPU 辨識（重新載入後生效）`,hand:`手`,none_short:`—`},r={"zh-Hant-TW":n,vi:{tagline:`Đánh thức phép thuật bằng cử chỉ`,subtitle:`Hệ thống nhận diện cử chỉ thời gian thực và tương tác phép thuật 3D bằng học máy`,nav_home:`Trang chủ`,nav_studio:`Xưởng phép`,nav_lab:`Phòng AI`,nav_grimoire:`Sách phép`,nav_analytics:`Phân tích`,nav_studio_s:`Xưởng`,nav_lab_s:`Phòng AI`,nav_grimoire_s:`Sách`,nav_analytics_s:`Phân tích`,settings:`Cài đặt`,back:`Quay lại`,cta_first:`Tạo cử chỉ đầu tiên`,cta_cast:`Bắt đầu thi triển`,stat_classes:`Lớp`,stat_trials:`Mẫu`,stat_model:`Mô hình`,none:`Chưa có`,not_tested:`Chưa kiểm thử`,test_acc:`Độ chính xác trên tập thử`,preview:`Xem trước`,enable_camera:`Bật camera`,stop_camera:`Tắt camera`,switch_camera:`Đổi camera trước/sau`,cam_front:`Camera trước`,cam_back:`Camera sau`,one_camera:`Thiết bị này chỉ có một camera`,privacy_title:`Hình ảnh chỉ được xử lý trên thiết bị`,privacy_body:`Hình camera và tọa độ bàn tay chỉ được tính trên điện thoại này, không tải lên. Chỉ khi bạn bấm “Xuất” mới tạo tệp. Không dùng micro.`,cam_starting:`Đang mở camera…`,cam_on:`Camera đang bật`,cam_off:`Camera chưa bật`,err_insecure:`Cần HTTPS để dùng camera. Mở địa chỉ https:// bằng Safari hoặc Chrome.`,err_unsupported:`Trình duyệt này không dùng được camera. Hãy dùng Safari hoặc Chrome.`,err_denied:`Cho phép dùng camera rồi thử lại`,err_busy:`Camera đang bị ứng dụng khác dùng. Đóng ứng dụng đó rồi thử lại.`,err_notfound:`Không tìm thấy camera.`,retry:`Thử lại`,model_loading:`Đang tải mô hình bàn tay…`,model_error:`Tải mô hình bàn tay thất bại`,model_ready:`Mô hình bàn tay sẵn sàng`,show_hand:`Đưa tay vào khung hình`,one_hand:`Chỉ để một bàn tay trong khung hình`,hold_pose:`Giữ nguyên tư thế`,coach_collect:`{c}: {pose}. Bấm “Thu mẫu” rồi giữ khoảng 1 giây. Hạ tay giữa các lượt.`,coach_next:`Tiếp theo: thu {c}`,coach_train:`Tiếp theo: tạo mô hình và thi triển`,coach_studio:`Vào Xưởng thi triển phép`,coach_s3:`Tạo mô hình`,coach_s4:`Thi triển`,detecting:`Đang chuẩn bị nhận diện…`,lower_hand:`Hạ tay rồi thử lại`,too_far:`Đưa tay lại gần hơn`,at_edge:`Đưa tay vào giữa khung`,unrecognized:`Không nhận ra`,too_few_votes:`Chưa đủ phiếu`,too_far_samples:`Tư thế khác xa mẫu đã học`,tie:`Hòa phiếu, chưa xác định`,no_model:`Chưa có mô hình. Vào Phòng AI để thu mẫu trước.`,uncalibrated:`Chưa hiệu chỉnh`,ai_vision:`AI 視覺`,cinema:`Chế độ điện ảnh`,votes:`Số phiếu`,instant:`Dự đoán tức thời`,stable:`Phép ổn định`,infer_ms:`Thời gian suy luận`,render_fps:`FPS vẽ`,detect_hz:`Tần số nhận diện`,lab_title:`Phòng AI`,choose_class:`Chọn lớp`,split:`Vai trò`,split_train:`Học`,split_validation:`Hiệu chỉnh`,split_test:`Thử`,distance:`Khoảng cách`,near:`Gần`,far:`Xa`,session:`Phiên`,new_session:`Phiên mới`,collect:`Thu mẫu`,undo_last:`Bỏ lượt gần nhất`,valid_trials:`Lượt hợp lệ`,rejected_trials:`Bị loại`,collecting:`Đang thu…`,saved_trial:`Đã lưu một lượt`,unknown_pose:`Tư thế lạ`,unknown_hint:`Làm một tư thế không thuộc phép nào (ví dụ giơ ngón cái, co nửa bàn tay).`,update_model:`Cập nhật mô hình`,k_label:`k`,feature_label:`Đặc trưng`,need_more:`Mỗi lớp cần ít nhất {n} lượt học`,need_classes:`Cần ít nhất hai lớp`,model_saved:`Đã tạo phiên bản mới: {v}`,back_to_original:`Về mô hình gốc`,add_gesture:`Thêm cử chỉ`,gesture_name:`Tên cử chỉ`,effect_template:`Mẫu hiệu ứng`,color:`Màu`,create:`Tạo`,cancel:`Hủy`,overlap_warn:`“{a}” hay bị nhận thành “{b}” ({n}). Hãy đổi tư thế hoặc thu thêm.`,pose_solaris:`Xòe năm ngón, lòng bàn tay hướng về camera`,pose_abyss:`Nắm tay, ngón cái khép tự nhiên`,pose_glacia:`Ngón trỏ và giữa thành chữ V, khép ba ngón còn lại`,pose_voltaris:`Chỉ giơ ngón trỏ`,pose_ignis:`Giơ ngón trỏ và ngón út, gập các ngón còn lại`,sound:`Âm thanh`,charging:`Đang nạp năng lượng {n}%`,release_tip:`Đã nạp đầy! Rút tay ra để phóng`,pose_aqua:`Chỉ giơ ngón út`,pose_sakura:`Giơ ngón trỏ, giữa và áp út`,pose_portal:`Ngón cái chạm ngón trỏ thành vòng OK`,suggest_pose:`Tư thế gợi ý`,spell_ignis:`Lửa đầu ngón tay`,spell_aqua:`Cầu nước`,spell_sakura:`Hoa anh đào`,spell_portal:`Cổng không gian`,spell_solaris:`Lõi mặt trời`,spell_abyss:`Hố đen hư không`,spell_glacia:`Lãnh địa băng`,spell_voltaris:`Xung sấm sét`,try_spell:`Thử`,samples_n:`{n} lượt`,analytics_title:`Phân tích mô hình`,version:`Phiên bản`,versions:`Lịch sử phiên bản`,set_active:`Dùng bản này`,active:`Đang dùng`,start_test:`Bắt đầu kiểm thử`,test_running:`Đang kiểm thử`,test_prompt:`Hãy làm:`,test_progress:`Lượt {i} / {n}`,test_done:`Kiểm thử xong`,test_per_class:`Số lượt mỗi lớp`,test_unknown_n:`Số lượt tư thế lạ`,finish_early:`Kết thúc sớm`,accuracy:`Accuracy`,macro_f1:`Macro F1`,unknown_accept:`Tỷ lệ nhận nhầm tư thế lạ`,known_reject:`Tỷ lệ từ chối tư thế đã biết`,confusion:`Ma trận nhầm lẫn`,reject_col:`Từ chối`,true_label:`Thật`,predicted:`Dự đoán`,no_eval:`Phiên bản này chưa kiểm thử.`,experiments:`So sánh ngoại tuyến (cùng bộ mẫu)`,exp_note:`Học trên lượt “Học”, tính trên lượt của vai trò đã chọn. Không phải kết quả kiểm thử chính thức.`,eval_on:`Dữ liệu đánh giá`,by_distance:`Theo khoảng cách`,not_enough_data:`Chưa đủ dữ liệu`,dist_mult:`Hệ số ngưỡng khoảng cách`,off:`Tắt`,export_json:`Xuất bản sao JSON`,export_csv:`Xuất lượt CSV`,export_eval:`Xuất kiểm thử CSV`,import_json:`Nhập bản sao`,perf:`Nhật ký hiệu năng`,perf_note:`Tự ghi khi dùng Xưởng phép.`,activation_ms:`Thời gian đến khi thi triển`,lang:`Ngôn ngữ`,quality:`Chất lượng`,reduce_motion:`Giảm chuyển động`,grace:`Đệm chuyển tiếp (giữ phép khi bị từ chối)`,detect_two:`Phát hiện hai tay (cảnh báo)`,debug_hud:`Hiện thông tin gỡ lỗi`,storage:`Dữ liệu cục bộ`,persist_ok:`Đã được lưu bền`,persist_no:`Trình duyệt có thể tự xóa dữ liệu, hãy xuất bản sao thường xuyên`,delete_all:`Xóa toàn bộ dữ liệu`,confirm_delete:`Xóa mọi lượt mẫu, mô hình và lần kiểm thử? Không thể hoàn tác.`,build:`Mã bản`,save_failed:`Chưa lưu được, dữ liệu chỉ còn trong phiên này`,webgl_off:`Không dùng được 3D, đã chuyển sang chế độ giới hạn`,quality_lite:`Lite`,quality_balanced:`Balanced`,quality_ultra:`Ultra`,auto_down:`Đã tự hạ chất lượng`,first_hint:`Vào Phòng AI thu mẫu cho từng cử chỉ, rồi bấm “Cập nhật mô hình”.`,offline_note:`Lần mở đầu cần mạng để tải mô hình bàn tay.`,calib_status:`Hiệu chỉnh`,calibrated:`Đã hiệu chỉnh`,delete:`Xóa`,deps_warn:`Sẽ xóa kèm {n} phiên bản mô hình dùng lớp này.`,trials_of:`{c}: {n} lượt`,manage:`Quản lý cử chỉ và mẫu`,manage_short:`Quản lý`,manage_tip:`Chạm vào một cử chỉ để xem hình từng lượt mẫu, xóa lượt hỏng hoặc xóa cả cử chỉ.`,edit_gesture:`Sửa`,delete_gesture:`Xóa cử chỉ`,save:`Lưu`,deleted:`Đã xóa`,no_samples:`Chưa có mẫu nào.`,delete_gesture_q:`Xóa “{c}”?`,delete_gesture_body:`Sẽ xóa cả {n} lượt mẫu của cử chỉ này. Không thể hoàn tác.`,delete_models_too:`Xóa luôn {n} phiên bản mô hình từng dùng cử chỉ này và kết quả kiểm thử của chúng`,restore_tip:`Phép gốc có thể thêm lại sau, nhưng phải thu mẫu lại.`,restore_builtin:`Thêm lại {c}`,clear_samples:`Xóa hết mẫu`,clear_samples_q:`Xóa hết mẫu của “{c}”?`,clear_samples_body:`Sẽ xóa {n} lượt mẫu, cử chỉ vẫn được giữ lại.`,odd_tip:`Lượt có dấu ⚠ giống một cử chỉ khác hơn. Nên xóa rồi thu lại.`,odd_warn:`Có {n} lượt mẫu giống một cử chỉ khác hơn. Nên xóa rồi thu lại.`,pair_warn:`“{a}” và “{b}” quá giống nhau, AI không phân biệt được. Hãy xóa một trong hai hoặc đổi sang tư thế khác.`,trial_odd:`Lượt này giống “{a}” hơn “{b}”. Bấm “Bỏ lượt gần nhất” để thu lại.`,name_empty:`Hãy nhập tên`,name_dup:`Đã có cử chỉ trùng tên`,add_tip:`Chọn một tư thế tĩnh khác hẳn các cử chỉ đang có.`,advanced:`Tùy chọn nâng cao (cho thí nghiệm)`,coach_s1:`Thu cử chỉ`,coach_own_pose:`Làm tư thế bạn tự chọn`,coach_update:`Cập nhật mô hình và thi triển`,coach_partial:`Chưa đủ mẫu nên chưa dùng: {c}`,stale:`Mẫu đã thay đổi hoặc mô hình là bản cũ`,participant:`Mã người thử`,force_cpu:`Ép nhận diện bằng CPU (có hiệu lực sau khi tải lại)`,hand:`Tay`,none_short:`—`},en:{tagline:`Awaken magic with a gesture`,subtitle:`Real-time ML gesture recognition and 3D magic interaction`,nav_home:`Home`,nav_studio:`Studio`,nav_lab:`AI Lab`,nav_grimoire:`Grimoire`,nav_analytics:`Analytics`,nav_studio_s:`Studio`,nav_lab_s:`Lab`,nav_grimoire_s:`Spells`,nav_analytics_s:`Stats`,settings:`Settings`,back:`Back`,cta_first:`Create first gesture`,cta_cast:`Start casting`,stat_classes:`Classes`,stat_trials:`Samples`,stat_model:`Model`,none:`None`,not_tested:`Not tested`,test_acc:`Test accuracy`,preview:`Preview`,enable_camera:`Enable camera`,stop_camera:`Stop camera`,switch_camera:`Switch front/rear camera`,cam_front:`Front`,cam_back:`Rear`,one_camera:`This device has only one camera`,privacy_title:`Images stay on this device`,privacy_body:`Camera frames and hand coordinates are processed on this phone and never uploaded. Files are created only when you tap “Export”. No microphone.`,cam_starting:`Starting camera…`,cam_on:`Camera on`,cam_off:`Camera off`,err_insecure:`Camera needs HTTPS. Open the https:// address in Safari or Chrome.`,err_unsupported:`This browser cannot use the camera. Use Safari or Chrome.`,err_denied:`Allow camera access and retry`,err_busy:`The camera is in use by another app. Close it and retry.`,err_notfound:`No camera found.`,retry:`Retry`,model_loading:`Loading hand model…`,model_error:`Hand model failed to load`,model_ready:`Hand model ready`,show_hand:`Show your hand`,one_hand:`Show one hand`,hold_pose:`Hold your pose`,coach_collect:`{c}: {pose}. Tap “Collect sample” and hold for about 1 second. Lower your hand between trials.`,coach_next:`Next: collect {c}`,coach_train:`Next: build the model and cast`,coach_studio:`Go to the Studio and cast`,coach_s3:`Build model`,coach_s4:`Cast`,detecting:`Preparing detection…`,lower_hand:`Lower your hand and try again`,too_far:`Move your hand closer`,at_edge:`Move your hand to the center`,unrecognized:`Not recognized`,too_few_votes:`Too few votes`,too_far_samples:`Too far from known samples`,tie:`Tied vote`,no_model:`No model yet. Collect samples in the AI Lab first.`,uncalibrated:`Not calibrated`,ai_vision:`AI 視覺`,cinema:`Cinema mode`,votes:`Votes`,instant:`Instant prediction`,stable:`Stable spell`,infer_ms:`Inference`,render_fps:`Render FPS`,detect_hz:`Detection rate`,lab_title:`AI Lab`,choose_class:`Class`,split:`Role`,split_train:`Train`,split_validation:`Validation`,split_test:`Test`,distance:`Distance`,near:`Near`,far:`Far`,session:`Session`,new_session:`New session`,collect:`Collect sample`,undo_last:`Undo last`,valid_trials:`Valid trials`,rejected_trials:`Rejected`,collecting:`Collecting…`,saved_trial:`Trial saved`,unknown_pose:`Unknown pose`,unknown_hint:`Make a pose that is not a spell (thumbs-up, half fist…).`,update_model:`Update model`,k_label:`k`,feature_label:`Feature`,need_more:`Each class needs at least {n} training trials`,need_classes:`Need at least two classes`,model_saved:`New version created: {v}`,back_to_original:`Back to original model`,add_gesture:`Add gesture`,gesture_name:`Gesture name`,effect_template:`Effect template`,color:`Color`,create:`Create`,cancel:`Cancel`,overlap_warn:`“{a}” is often recognized as “{b}” ({n}). Change the pose or collect more.`,pose_solaris:`Open palm toward the camera`,pose_abyss:`Fist, thumb relaxed`,pose_glacia:`Index and middle finger V`,pose_voltaris:`Index finger only`,pose_ignis:`Index and little finger up, others folded`,sound:`Sound`,charging:`Charging {n}%`,release_tip:`Fully charged! Pull your hand away to release`,pose_aqua:`Little finger only`,pose_sakura:`Index, middle and ring finger up`,pose_portal:`Thumb and index finger make an OK circle`,suggest_pose:`Suggested pose`,spell_ignis:`Fingertip Flames`,spell_aqua:`Water Sphere`,spell_sakura:`Cherry Blossoms`,spell_portal:`Space Gate`,spell_solaris:`Solar Core`,spell_abyss:`Void Black Hole`,spell_glacia:`Ice Crystal Domain`,spell_voltaris:`Thunder Pulse`,try_spell:`Try`,samples_n:`{n} trials`,analytics_title:`Model analytics`,version:`Version`,versions:`Version history`,set_active:`Use this version`,active:`Active`,start_test:`Start test`,test_running:`Testing`,test_prompt:`Please make:`,test_progress:`Trial {i} / {n}`,test_done:`Test finished`,test_per_class:`Trials per class`,test_unknown_n:`Unknown-pose trials`,finish_early:`Finish early`,accuracy:`Accuracy`,macro_f1:`Macro F1`,unknown_accept:`Unknown false-accept rate`,known_reject:`Known reject rate`,confusion:`Confusion matrix`,reject_col:`Reject`,true_label:`True`,predicted:`Predicted`,no_eval:`This version has not been tested.`,experiments:`Offline comparison (same trials)`,exp_note:`Fit on “Train” trials, scored on the selected role. Not an official test result.`,eval_on:`Evaluate on`,by_distance:`By distance`,not_enough_data:`Not enough data`,dist_mult:`Distance threshold ×`,off:`Off`,export_json:`Export JSON backup`,export_csv:`Export trials CSV`,export_eval:`Export test CSV`,import_json:`Import backup`,perf:`Performance log`,perf_note:`Recorded automatically in the Studio.`,activation_ms:`Time to cast`,lang:`Language`,quality:`Quality`,reduce_motion:`Reduce motion`,grace:`Transition grace (keep spell on reject)`,detect_two:`Detect two hands (warning)`,debug_hud:`Show debug info`,storage:`Local data`,persist_ok:`Persistent storage granted`,persist_no:`The browser may clear data; export backups regularly`,delete_all:`Delete all data`,confirm_delete:`Delete all trials, models and tests? This cannot be undone.`,build:`Build`,save_failed:`Save failed. Session only`,webgl_off:`3D unavailable, limited mode`,quality_lite:`Lite`,quality_balanced:`Balanced`,quality_ultra:`Ultra`,auto_down:`Quality lowered automatically`,first_hint:`Collect samples for each gesture in the AI Lab, then tap “Update model”.`,offline_note:`First launch needs network to download the hand model.`,calib_status:`Calibration`,calibrated:`Calibrated`,delete:`Delete`,deps_warn:`Also deletes {n} model versions that use this class.`,trials_of:`{c}: {n} trials`,manage:`Manage gestures and samples`,manage_short:`Manage`,manage_tip:`Tap a gesture to see a drawing of each sample, delete bad ones, or delete the whole gesture.`,edit_gesture:`Edit`,delete_gesture:`Delete gesture`,save:`Save`,deleted:`Deleted`,no_samples:`No samples yet.`,delete_gesture_q:`Delete “{c}”?`,delete_gesture_body:`This also deletes its {n} samples and cannot be undone.`,delete_models_too:`Also delete the {n} model versions that used this gesture, with their test results`,restore_tip:`You can add a built-in spell back later, but its samples must be collected again.`,restore_builtin:`Add back {c}`,clear_samples:`Clear samples`,clear_samples_q:`Clear the samples of “{c}”?`,clear_samples_body:`This deletes {n} samples. The gesture itself stays.`,odd_tip:`Samples marked ⚠ look more like another gesture. Delete and collect them again.`,odd_warn:`{n} samples look more like another gesture. Delete and collect them again.`,pair_warn:`“{a}” and “{b}” are too similar for the AI to tell apart. Delete one or use a different pose.`,trial_odd:`This sample looks more like “{a}” than “{b}”. Tap “Undo last” to redo it.`,name_empty:`Enter a name`,name_dup:`That name is already used`,add_tip:`Pick a static pose that is clearly different from your other gestures.`,advanced:`Advanced (for experiments)`,coach_s1:`Collect gestures`,coach_own_pose:`Make the pose you chose`,coach_update:`Update the model and cast`,coach_partial:`Not enough samples yet, so not used: {c}`,stale:`Samples changed, or this is an old model`,participant:`Participant code`,force_cpu:`Force CPU detection (after reload)`,hand:`Hand`,none_short:`—`}},i=`zh-Hant-TW`;function a(e){i=e,document.documentElement.lang=e===`zh-Hant-TW`?`zh-Hant-TW`:e}function o(e,t){let a=r[i][e]??n[e]??e;if(t)for(let[e,n]of Object.entries(t))a=a.replace(`{${e}}`,String(n));return a}var s=`aether-w15`,c=1,l=[`trials`,`models`,`evals`,`classes`,`meta`],u=null,d=!1,f={};async function p(){try{u=await new Promise((e,t)=>{let n=indexedDB.open(s,c);n.onupgradeneeded=()=>{let e=n.result;for(let t of l)e.objectStoreNames.contains(t)||e.createObjectStore(t,{keyPath:`id`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}catch{d=!0;for(let e of l)f[e]=new Map}}function m(e,t){return u.transaction(e,t).objectStore(e)}function h(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}async function g(e){return d?[...f[e].values()]:h(m(e,`readonly`).getAll())}async function _(e,t){if(d)f[e].set(t.id,t);else try{await h(m(e,`readwrite`).put(t))}catch(n){d=!0;for(let e of l)f[e]??(f[e]=new Map);throw f[e].set(t.id,t),n}}async function v(e,t){d?f[e].delete(t):await h(m(e,`readwrite`).delete(t))}async function y(){for(let e of l)d?f[e].clear():await h(m(e,`readwrite`).clear())}var b=[`F0`,`F05`,`F1`,`F2`,`F3`];function x(e,t,n){let r=n/t,i=Array(63);for(let t=0;t<21;t++)i[3*t]=e[t].x,i[3*t+1]=e[t].y*r,i[3*t+2]=e[t].z;return i}function S(e){for(let t=0;t<e.length;t++)if(!Number.isFinite(e[t]))return!1;return!0}function C(e,t){return[e[3*t],e[3*t+1],e[3*t+2]]}function w(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function T(e){return Math.hypot(e[0],e[1],e[2])}function E(e){return T(w(C(e,5),C(e,17)))}var D={tip:.3,ext:2,gap:.6,z:.3};function O(e){let t=t=>[e[3*t],e[3*t+1],e[3*t+2]*D.z],n=t(0),r=[5,9,13,17].map(t),i=r.reduce((e,t)=>e+T(w(t,n)),0)/4;if(!(i>1e-4))return null;let a=r.reduce((e,t)=>e+t[0],0)/4-n[0],o=r.reduce((e,t)=>e+t[1],0)/4-n[1],s=Math.hypot(a,o);if(!(s>1e-4))return null;a/=s,o/=s;let c=(r[0][0]-n[0])*(r[3][1]-n[1])-(r[0][1]-n[1])*(r[3][0]-n[0])>=0?1:-1,l=(e,t,n)=>Math.max(t,Math.min(n,e)),u=[];for(let e of[4,8,12,16,20]){let r=t(e),s=r[0]-n[0],l=r[1]-n[1];u.push(D.tip*(s*a+l*o)/i,D.tip*c*(-s*o+l*a)/i,D.tip*(r[2]-n[2])/i)}let d=(e,n)=>T(w(t(e),t(n)))/i;for(let[e,t]of[[8,6],[12,10],[16,14],[20,18]])u.push(D.ext*l(d(e,0)-d(t,0),-.35,.45));u.push(D.ext*l(d(4,17)-d(2,17),-.35,.45));for(let[e,t]of[[4,8],[8,12],[12,16],[16,20],[4,6]])u.push(D.gap*l(d(e,t),0,1));return S(u)?u:null}function k(e,t){if(e.length!==63||!S(e))return null;if(t===`F0`)return e.slice();if(t===`F3`)return O(e);let n=C(e,0),r=Array(63);for(let t=0;t<21;t++)r[3*t]=e[3*t]-n[0],r[3*t+1]=e[3*t+1]-n[1],r[3*t+2]=e[3*t+2]-n[2];if(t===`F05`)return r;let i=E(e);if(!(i>1e-4))return null;let a=r.map(e=>e/i);if(t===`F1`)return a;let o=e=>C(a,e),s=[];for(let e of[4,8,12,16,20])s.push(T(o(e)));for(let[e,t]of[[4,8],[8,12],[12,16],[16,20],[4,20]])s.push(T(w(o(e),o(t))));for(let[e,t,n]of[[2,3,4],[5,6,7],[9,10,11],[13,14,15],[17,18,19]]){let r=w(o(e),o(t)),i=w(o(n),o(t)),a=T(r),c=T(i),l=a>1e-9&&c>1e-9?(r[0]*i[0]+r[1]*i[1]+r[2]*i[2])/(a*c):1;l=Math.max(-1,Math.min(1,l)),s.push(Math.acos(l)/Math.PI)}let c=a.concat(s);return S(c)?c:null}function A(e){let t=e.length,n=e[0].length,r=Array(n),i=Array(t);for(let a=0;a<n;a++){for(let n=0;n<t;n++)i[n]=e[n][a];i.sort((e,t)=>e-t),r[a]=t%2?i[t-1>>1]:(i[t/2-1]+i[t/2])/2}return r}function j(e,t,n,r=.08){for(let t of e)if(!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.z))return{issue:`nan`,palmFrac:0};let i=(e[5].x-e[17].x)*t,a=(e[5].y-e[17].y)*n,o=Math.hypot(i,a)/Math.min(t,n);if(!(E(x(e,t,n))>1e-4))return{issue:`degenerate`,palmFrac:o};for(let t of[0,5,9,13,17]){let n=e[t];if(n.x<-.02||n.x>1.02||n.y<-.02||n.y>1.02)return{issue:`edge`,palmFrac:o}}return o<r?{issue:`tooFar`,palmFrac:o}:{issue:`ok`,palmFrac:o}}function ee(e,t=.7){return Math.max(1,Math.ceil(e*t-1e-9))}function M(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r]-t[r];n+=i*i}return Math.sqrt(n)}function te(e,t,n,r){let i=[];for(let n of e)n.id!==r&&i.push({id:n.id,label:n.label,dist:M(n.vec,t)});return i.sort((e,t)=>e.dist-t.dist||(e.id<t.id?-1:+(e.id>t.id))),i.slice(0,Math.min(n,i.length))}function ne(e,t,n,r,i,a){let o=te(e,t,n,a),s={k:n,minVotes:r,neighbors:o,maxDist:typeof i==`number`?i:null};if(o.length===0)return{...s,status:`rejected`,label:null,top:null,votes:0,voteTable:[],meanDist:null,reason:`empty`};let c=new Map;for(let e of o)c.set(e.label,(c.get(e.label)??0)+1);let l=[...c.entries()].sort((e,t)=>t[1]-e[1]||(e[0]<t[0]?-1:1)),[u,d]=l[0],f=o.filter(e=>e.label===u),p=f.reduce((e,t)=>e+t.dist,0)/f.length,m=i==null?null:typeof i==`number`?i:i[u]??null,h={...s,maxDist:m,top:u,votes:d,voteTable:l,meanDist:p};return l.length>1&&l[1][1]===d?{...h,status:`rejected`,label:null,reason:`tie`}:d<r?{...h,status:`rejected`,label:null,reason:`votes`}:m!=null&&p>m?{...h,status:`rejected`,label:null,reason:`distance`}:{...h,status:`accepted`,label:u,reason:null}}var re=1.5,ie=.7,ae=e=>{let t=[...e].sort((e,t)=>e-t);return t.length?t[t.length>>1]:0};function oe(e,t){return e.map(n=>{let r=[],i=1/0;for(let t of e){if(t===n)continue;let e=M(n.vec,t.vec);t.label===n.label?r.push(e):i=Math.min(i,e)}r.sort((e,t)=>e-t);let a=r.slice(0,t);return{label:n.label,own:a.length?a.reduce((e,t)=>e+t,0)/a.length:0,gap:i}})}function se(e,t,n=1/0){let r={status:`insufficient`,limits:{},p95:null,n:0},i=[...new Set(e.map(e=>e.label))],a=oe(e,t),o={};for(let e of i){let t=a.filter(t=>t.label===e);if(t.length<3)return{...r,why:`perClass`};let i=Math.max(...t.map(e=>e.own)),s=ae(t.map(e=>e.gap).filter(Number.isFinite));if(o[e]=Math.min(n,Math.max(re*i,ie*s)),!(o[e]>1e-9))return{...r,why:`degenerate`}}return{status:`calibrated`,limits:o,p95:Math.max(...a.map(e=>e.own)),floor:ae(a.map(e=>e.gap).filter(Number.isFinite)),n:e.length}}function ce(e,t){let n=new Map,r=new Map;for(let i of e){r.set(i.label,(r.get(i.label)??0)+1);let a=new Map;for(let t of e)t!==i&&a.set(t.label,[...a.get(t.label)??[],M(i.vec,t.vec)]);let o=e=>{if(!e?.length)return 1/0;let n=e.sort((e,t)=>e-t).slice(0,t);return n.reduce((e,t)=>e+t,0)/n.length},s=o(a.get(i.label));if(Number.isFinite(s)){for(let[e,t]of a)if(e!==i.label&&o(t)<=s*1.15){let t=[i.label,e].sort().join(`\0`);n.set(t,(n.get(t)??0)+1)}}}let i=[];for(let[e,t]of n){let[n,a]=e.split(`\0`),o=r.get(n)+r.get(a);t/o>=.3&&i.push({a:n,b:a,n:t,total:o})}return i}function le(e,t){let n=new Map;for(let r of e){if(e.filter(e=>e.label===r.label).length<2)continue;let i=ne(e,r.vec,Math.min(t,e.filter(e=>e.label===r.label).length-1),1,null,r.id);i.top&&i.top!==r.label&&i.reason!==`tie`&&n.set(r.id,i.top)}return n}var ue=`__unknown__`,de=`__reject__`;function fe(e,t){let n=e.some(e=>e.trueLabel===`__unknown__`)?[...t,ue]:[...t],r=[...t,de],i=n.map(()=>r.map(()=>0)),a=new Map(r.map((e,t)=>[e,t])),o=new Map(n.map((e,t)=>[e,t])),s=0,c=0,l=0,u=0,d=0;for(let t of e){let e=o.get(t.trueLabel);if(e===void 0)continue;let n=t.predicted==null?de:t.predicted,r=a.get(n)??a.get(`__reject__`);i[e][r]++,t.trueLabel===`__unknown__`?(u++,t.predicted!=null&&d++):(s++,t.predicted===t.trueLabel&&c++,t.predicted??l++)}let f=t.map((e,n)=>{let a=i[n][n],o=0,s=0;for(let e=0;e<t.length;e++)e!==n&&(o+=i[e][n]);for(let e=0;e<r.length;e++)s+=i[n][e];let c=s-a,l=a+o>0?a/(a+o):null,u=s>0?a/s:null,d=2*a+o+c>0?2*a/(2*a+o+c):null;return{label:e,tp:a,fp:o,fn:c,support:s,precision:l,recall:u,f1:d}}),p=f.filter(e=>e.support>0&&e.f1!=null),m=p.length?p.reduce((e,t)=>e+t.f1,0)/p.length:null;return{classes:t,rows:n,cols:r,matrix:i,knownN:s,correct:c,accuracy:s?c/s:null,knownRejected:l,knownRejectRate:s?l/s:null,unknownN:u,unknownAccepted:d,unknownAcceptRate:u?d/u:null,perClass:f,macroF1:m,classesWithData:p.length,partial:p.length<t.length}}function pe(e){if(!e.length)return null;let t=[...e].sort((e,t)=>e-t),n=t.length;return n%2?t[n-1>>1]:(t[n/2-1]+t[n/2])/2}function me(e,t){if(!e.length)return null;let n=[...e].sort((e,t)=>e-t);return n[Math.max(0,Math.ceil(t*n.length)-1)]}var he=[`solaris`,`abyss`,`glacia`,`voltaris`,`ignis`,`aqua`,`sakura`,`portal`],ge={solaris:`#ffb050`,abyss:`#965fff`,glacia:`#9be7ff`,voltaris:`#7fa8ff`,ignis:`#ff7a2a`,aqua:`#3fc4ff`,sakura:`#ff9ec7`,portal:`#52e5c8`},_e=[{id:`solaris`,name:`Solaris`,effect:`solaris`,color:`#FFB050`,builtin:!0,createdAt:0},{id:`abyss`,name:`Abyss`,effect:`abyss`,color:`#965FFF`,builtin:!0,createdAt:0},{id:`glacia`,name:`Glacia`,effect:`glacia`,color:`#9BE7FF`,builtin:!0,createdAt:0},{id:`voltaris`,name:`Voltaris`,effect:`voltaris`,color:`#7FA8FF`,builtin:!0,createdAt:0}],ve=`w15-2612231614`,ye=`mediapipe-tasks-vision@0.10.21/hand_landmarker-float16-v1`,N={settings:{lang:`zh-Hant-TW`,quality:`balanced`,reduceMotion:typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,sound:!0,grace:!0,detectTwo:!0,debug:!1,participant:`P01`,forceCPU:!1,delegateChoice:null,facing:`user`,hidden:[],rev:3,activeModelId:null,sessionCounter:1,currentSession:``},classes:[..._e],trials:[],models:[],evals:[],perf:[],saveError:!1},be=new Set;function xe(){for(let e of be)e()}function Se(e){return`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}async function Ce(e,t){try{await _(e,t)}catch{N.saveError=!0,xe()}}function we(e){let t=new Date;return`S${String(e).padStart(2,`0`)}-${t.getMonth()+1}${String(t.getDate()).padStart(2,`0`)}`}async function P(){await p(),d&&(N.saveError=!0);let e=await g(`meta`),t=e.find(e=>e.id===`settings`);t&&(Object.assign(N.settings,t.value),t.value.rev||(N.settings.grace=!0),(t.value.rev??0)<3&&(N.settings.quality=`balanced`,N.settings.rev=3)),N.settings.currentSession||(N.settings.currentSession=we(N.settings.sessionCounter));let n=await g(`classes`);N.classes=[..._e.filter(e=>!N.settings.hidden.includes(e.id)),...n.filter(e=>!e.builtin).sort((e,t)=>e.createdAt-t.createdAt)],N.trials=(await g(`trials`)).sort((e,t)=>e.createdAt-t.createdAt),N.models=(await g(`models`)).sort((e,t)=>e.createdAt-t.createdAt),N.evals=(await g(`evals`)).sort((e,t)=>e.createdAt-t.createdAt);let r=e.find(e=>e.id===`perf`);r&&(N.perf=r.value),ut()}async function Te(){await Ce(`meta`,{id:`settings`,value:N.settings}),xe()}async function Ee(e){N.perf=[...N.perf.slice(-49),e],await Ce(`meta`,{id:`perf`,value:N.perf})}async function et(e){N.trials.push(e),await Ce(`trials`,e),xe()}async function F(e){N.trials=N.trials.filter(t=>t.id!==e);try{await v(`trials`,e)}catch{N.saveError=!0}xe()}async function tt(e){N.classes.push(e),await Ce(`classes`,e),xe()}async function I(e,t){let n=at(e);n&&!n.builtin&&(Object.assign(n,t),await Ce(`classes`,n),xe())}async function nt(e){for(let t of N.trials.filter(t=>t.label===e))await v(`trials`,t.id).catch(()=>{N.saveError=!0});N.trials=N.trials.filter(t=>t.label!==e),xe()}async function rt(e,t){for(let n of N.models.filter(t=>t.classes.includes(e)))if(t){await v(`models`,n.id).catch(()=>{});for(let e of N.evals.filter(e=>e.modelId===n.id))await v(`evals`,e.id).catch(()=>{})}else n.names?.[e]||(n.names={...n.names,[e]:ot(e)},await Ce(`models`,n));if(t){let t=new Set(N.models.filter(t=>t.classes.includes(e)).map(e=>e.id));N.models=N.models.filter(e=>!t.has(e.id)),N.evals=N.evals.filter(e=>!t.has(e.modelId))}await nt(e),_e.some(t=>t.id===e)?N.settings.hidden=[...new Set([...N.settings.hidden,e])]:await v(`classes`,e).catch(()=>{}),N.classes=N.classes.filter(t=>t.id!==e);let n=N.models.find(e=>e.id===N.settings.activeModelId);if(!n||n.classes.includes(e)){let e=mt({feature:`F3`,k:3,distMult:1,parent:null});if(e.ok){await ht(e.m);return}N.settings.activeModelId=null}await Te(),ut(),xe()}async function it(){N.classes=[..._e,...N.classes.filter(e=>!e.builtin)],N.settings.hidden=[],await Te()}function at(e){return N.classes.find(t=>t.id===e)}function ot(e,t=!1){if(e===`__unknown__`)return`∅`;let n=at(e);return n?t?n.name.slice(0,3):n.name:N.models.find(t=>t.names?.[e])?.names[e]??_e.find(t=>t.id===e)?.name??e}var st=null;function ct(){return st}function lt(e){let t=[];for(let n of e.samples){let r=k(n.raw,e.feature);r&&t.push({id:n.id,label:n.label,vec:r})}return{m:e,samples:t}}function ut(){let e=N.models.find(e=>e.id===N.settings.activeModelId)??null;st=e?lt(e):null}function dt(e,t){let n=k(t,e.m.feature);return n?ne(e.samples,n,e.m.k,e.m.minVotes,e.m.limits??e.m.maxDist):null}function ft(){let e=new Map;for(let t of N.trials)t.split===`train`&&t.label!==`__unknown__`&&e.set(t.label,(e.get(t.label)??0)+1);return e}var pt=1.5;function mt(e){let t=(e.trials??N.trials).filter(e=>e.split===`train`&&e.label!==`__unknown__`&&at(e.label)),n=new Map;for(let e of t)n.set(e.label,(n.get(e.label)??0)+1);let r=(e.classes??[...n.keys()]).filter(t=>(n.get(t)??0)>=e.k);if(r.length<2)return{ok:!1,reason:n.size<2?`need_classes`:`need_more`};let i=t.filter(e=>r.includes(e.label)),a=e.voteRatio??.6,o={id:Se(`m`),name:`v${N.models.length+1}`,createdAt:Date.now(),parent:e.parent??N.settings.activeModelId,classes:N.classes.filter(e=>r.includes(e.id)).map(e=>e.id),feature:e.feature,k:e.k,voteRatio:a,minVotes:ee(e.k,a),distMult:e.distMult,calib:{status:`insufficient`,p95:null,n:0},maxDist:null,samples:i.map(e=>({id:e.id,label:e.label,raw:e.raw})),detector:ye,build:ve},s=se(lt(o).samples,o.k,o.feature===`F3`?pt:1/0);return o.names=Object.fromEntries(o.classes.map(e=>[e,ot(e)])),o.calib=s,o.limits=s.status===`calibrated`&&o.distMult!=null?Object.fromEntries(Object.entries(s.limits).map(([e,t])=>[e,t*o.distMult])):null,o.maxDist=o.limits?Math.max(...Object.values(o.limits)):null,{ok:!0,m:o}}async function ht(e){N.models.push(e),await Ce(`models`,e),N.settings.activeModelId=e.id,await Te(),ut(),xe()}async function gt(e){N.settings.activeModelId=e,ut(),await Te()}function _t(){let e=[];for(let t of N.trials){if(t.split!==`train`||t.label===`__unknown__`||!at(t.label))continue;let n=k(t.raw,`F3`);n&&e.push({id:t.id,label:t.label,vec:n})}return e}function vt(){let e=_t(),t=ft();return{pairs:ce(e.filter(e=>(t.get(e.label)??0)>=2),3),odd:le(e,3)}}function yt(){if(!st||!st.m.limits&&st.m.distMult!=null)return!0;let e=ft(),t=new Set(N.trials.filter(t=>t.split===`train`&&t.label!==`__unknown__`&&at(t.label)&&(e.get(t.label)??0)>=st.m.k).map(e=>e.id));return t.size!==st.m.samples.length||st.m.samples.some(e=>!t.has(e.id))}async function bt(e){let t=N.evals.findIndex(t=>t.id===e.id);t>=0?N.evals[t]=e:N.evals.push(e),await Ce(`evals`,e),xe()}function xt(e){return N.evals.filter(t=>t.modelId===e&&t.entries.length>0)}function St(e,t){return fe(e.entries.map(e=>({trueLabel:e.trueLabel,predicted:e.predicted})),t.classes)}function Ct(e,t,n,r,i){let a=mt({feature:e,k:t,distMult:n});if(!a.ok)return null;let o=lt(a.m),s=N.trials.filter(e=>e.split===r&&(e.label===`__unknown__`||a.m.classes.includes(e.label))&&(!i||e.distance===i)).map(e=>{let t=dt(o,e.raw);return{trueLabel:e.label,predicted:t&&t.status===`accepted`?t.label:null}});return{metrics:fe(s,a.m.classes),n:s.length,calib:a.m.calib,classes:a.m.classes}}async function wt(){await y().catch(()=>{}),N.trials=[],N.models=[],N.evals=[],N.perf=[],N.classes=[..._e],N.settings.activeModelId=null,N.settings.hidden=[],await Te(),ut(),xe()}async function Tt(e){let t=JSON.parse(e);if(t.format!==`aether-w15-backup`||!Array.isArray(t.trials))throw Error(`format`);let n=new Set(N.trials.map(e=>e.id)),r=0,i=0,a=0;for(let e of t.classes??[])at(e.id)||await tt(e);for(let e of t.trials)!n.has(e.id)&&Array.isArray(e.raw)&&e.raw.length===63&&(N.trials.push(e),await Ce(`trials`,e),r++);for(let e of t.models??[])N.models.find(t=>t.id===e.id)||(N.models.push(e),await Ce(`models`,e),i++);for(let e of t.evals??[])N.evals.find(t=>t.id===e.id)||(N.evals.push(e),await Ce(`evals`,e),a++);return N.trials.sort((e,t)=>e.createdAt-t.createdAt),xe(),{trials:r,models:i,evals:a}}function Et(e){if(e==null)return``;let t=String(e);return/[",\n]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}function en(){let e=`trial_id.session_id.split.participant_code.device.browser.hand.lighting.distance_band.true_label.model_id.feature_version.k.min_votes.max_distance.predicted_label.reject_reason.votes.valid_frames.inference_ms.activation_ms.evidence_ref.notes.build_id.camera_facing.timestamp.mean_distance.detector_version.palm_frac`.split(`.`),t=navigator.userAgent,n=new Map;for(let e of N.evals)for(let t of e.entries)n.set(t.trialId,{e,x:t});let r=[e.join(`,`)];for(let e of N.trials){let i=n.get(e.id),a=i?N.models.find(e=>e.id===i.e.modelId):void 0,o=[e.id,e.session,e.split,e.participant,t.includes(`iPhone`)?`iPhone`:t.includes(`Android`)?`Android`:`other`,t,e.hand,e.lighting,e.distance,e.label,a?.id??``,a?.feature??``,a?.k??``,a?.minVotes??``,a?.maxDist??``,i?i.x.predicted??``:``,i?.x.reason??``,i?.x.votes??``,e.validFrames,``,``,``,``,e.build,e.facing,new Date(e.createdAt).toISOString(),i?.x.meanDist??``,e.detector,e.palmFrac.toFixed(4)];r.push(o.map(Et).join(`,`))}return r.join(`
`)}function tn(){let e=[`eval_id,model_id,model_name,feature,k,min_votes,max_distance,trial_id,true_label,predicted_label,reject_reason,votes,mean_distance,device,build`];for(let t of N.evals){let n=N.models.find(e=>e.id===t.modelId);for(let r of t.entries)e.push([t.id,t.modelId,n?.name,n?.feature,n?.k,n?.minVotes,n?.maxDist,r.trialId,r.trueLabel,r.predicted??``,r.reason??``,r.votes,r.meanDist,t.device,t.build].map(Et).join(`,`))}return e.join(`
`)}function nn(e,t,n,r){let i=n.ox+e*n.dw,a=n.oy+t*n.dh;return r&&(i=n.cw-i),{x:i,y:a}}function rn(e,t,n){let r=r=>nn(e[r].x,e[r].y,t,n),i=[0,5,9,13,17],a=0,o=0;for(let e of i){let t=r(e);a+=t.x,o+=t.y}let s=r(5),c=r(17),l=Math.min(t.cw,t.ch),u=Math.max(28,Math.min(.5*l,Math.hypot(s.x-c.x,s.y-c.y)));return{center:{x:a/5,y:o/5},W:u,tipA:r(8),tipB:r(12),baseA:s,baseB:r(9),tips:[4,8,12,16,20].map(r)}}var an=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]];function L(e,t,...n){let r=document.createElement(e);if(t){for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e.startsWith(`on`)&&typeof n==`function`)r.addEventListener(e.slice(2).toLowerCase(),n);else if(e===`class`)r.className=n;else if(e===`style`&&typeof n==`object`)for(let[e,t]of Object.entries(n))e.startsWith(`--`)?r.style.setProperty(e,String(t)):r.style[e]=t;else e===`html`?r.innerHTML=n:r.setAttribute(e,n===!0?``:String(n))}}for(let e of n)e!=null&&e!==!1&&r.append(e instanceof Node?e:document.createTextNode(e));return r}function on(e,t=2200){let n=document.getElementById(`toast`);n||(n=L(`div`,{id:`toast`,role:`status`,"aria-live":`polite`}),document.body.append(n)),n.textContent=e,n.classList.add(`show`),clearTimeout(n._t),n._t=setTimeout(()=>n.classList.remove(`show`),t)}function sn(e){let t=document.getElementById(`sr-live`);t&&(t.textContent=e)}function cn(e,t,n=`text/plain`){let r=new Blob([t],{type:n+`;charset=utf-8`}),i=L(`a`,{href:URL.createObjectURL(r),download:e});document.body.append(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},500)}function ln(e,t=1){return e==null?`—`:(e*100).toFixed(t)+`%`}function un(e,t=1){return e==null||!Number.isFinite(e)?`—`:e.toFixed(t)}function dn(e,t,n,r){let i=L(`div`,{class:`seg`,role:`radiogroup`,"aria-label":r??``}),a=t=>{i.replaceChildren(...e.map(e=>L(`button`,{class:`seg-btn`+(e.value===t?` on`:``),role:`radio`,"aria-checked":e.value===t?`true`:`false`,onclick:()=>{a(e.value),n(e.value)}},e.label)))};return a(t),i}function fn(e,t,n,r,i=`#52E5FF`){let a=t.map(e=>nn(e.x,e.y,n,r));e.lineWidth=2,e.strokeStyle=i+`B0`,e.beginPath();for(let[t,n]of an)e.moveTo(a[t].x,a[t].y),e.lineTo(a[n].x,a[n].y);e.stroke(),e.fillStyle=i;for(let t=0;t<a.length;t++)e.beginPath(),e.arc(a[t].x,a[t].y,t===0?4:3,0,Math.PI*2),e.fill()}function pn(e,t,n){let r=Math.min(window.devicePixelRatio||1,2);(e.width!==Math.round(t*r)||e.height!==Math.round(n*r))&&(e.width=Math.round(t*r),e.height=Math.round(n*r),e.style.width=t+`px`,e.style.height=n+`px`);let i=e.getContext(`2d`);return i.setTransform(r,0,0,r,0,0),i}function mn(e,t,n){return e.videoWidth?function(e,t,n,r){let i=Math.max(n/e,r/t),a=e*i,o=t*i;return{s:i,dw:a,dh:o,ox:(n-a)/2,oy:(r-o)/2,cw:n,ch:r}}(e.videoWidth,e.videoHeight,t,n):null}var hn={solaris:`<circle cx="12" cy="12" r="4.2"/><g stroke-linecap="round"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></g>`,abyss:`<circle cx="12" cy="12" r="3.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.5" ry="3.4" transform="rotate(-18 12 12)"/>`,glacia:`<path d="M12 2.5l3.2 6.2-3.2 12.8-3.2-12.8z"/><path d="M8.8 8.7h6.4"/><path d="M4.5 9l2.5 3-2.5 5M19.5 9l-2.5 3 2.5 5"/>`,voltaris:`<path d="M13.5 2.5L5.5 13h5.2l-1.6 8.5 8.4-11.2h-5.3z" stroke-linejoin="round"/>`,ignis:`<path d="M12 2.5c.8 3.6 5.8 5.8 5.8 11a5.8 5.8 0 0 1-11.6 0c0-2.3 1.2-3.8 2.3-5 .3 1.500 1 2.300 1.800 2.600C9.700 8 10.300 5 12 2.500z" stroke-linejoin="round"/><path d="M12 19.300a2.400 2.400 0 0 1-2.400-2.500c0-1.600 1.400-2.300 2.400-3.800 1 1.500 2.400 2.200 2.400 3.800a2.400 2.400 0 0 1-2.400 2.500z"/>`,aqua:`<path d="M12 3c3.500 4.600 6 7.700 6 11a6 6 0 0 1-12 0c0-3.300 2.500-6.400 6-11z" stroke-linejoin="round"/><path d="M9 14.500a3 3 0 0 0 3 3" stroke-linecap="round"/>`,sakura:`<g stroke-linejoin="round"><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(72 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(144 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(216 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(288 12 12.500)"/></g>`,portal:`<circle cx="12" cy="12" r="9.2" stroke-dasharray="4.200 1.600"/><circle cx="12" cy="12" r="6.300"/><path d="M12 12c1.500-1.700 3.600-.8 3.300 1.200-.4 2.400-3.600 3-5.300 1.200-2-2.100-.9-5.400 1.800-6.300" stroke-linecap="round"/>`,unknown:`<circle cx="12" cy="12" r="8.5" stroke-dasharray="3 2.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.3 2.4c-.6.3-.9.8-.9 1.5v.5M12 16.6v.4" stroke-linecap="round"/>`};function gn(e,t=24,n=``){let r=L(`span`,{class:`glyph `+n,"aria-hidden":`true`});return r.innerHTML=`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${hn[e]??hn.unknown}</svg>`,r}function _n(e,t=22){let n={home:`<path d="M3.5 11L12 4l8.5 7v8.5h-5.5v-5h-6v5H3.5z" stroke-linejoin="round"/>`,studio:`<rect x="3" y="6.5" width="18" height="13" rx="3"/><path d="M8.5 6.5l1.5-2.5h4l1.5 2.5"/><circle cx="12" cy="13" r="3.4"/>`,lab:`<path d="M9.5 3.5v6L4.5 19a1.6 1.6 0 0 0 1.4 2.3h12.2a1.6 1.6 0 0 0 1.4-2.3L14.5 9.5v-6M8 3.5h8M7 15h10"/>`,grimoire:`<path d="M12 3.5l8.5 4.3-8.5 4.3-8.5-4.3z"/><path d="M3.5 12l8.5 4.3 8.5-4.3M3.5 16.2l8.5 4.3 8.5-4.3"/>`,analytics:`<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>`,settings:`<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>`,back:`<path d="M15 4.5L7.5 12 15 19.5" stroke-linecap="round" stroke-linejoin="round"/>`,switch:`<path d="M8 6l1.4-2h5.2L16 6h3a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" stroke-linejoin="round"/><path d="M8.3 12a3.9 3.9 0 0 1 7-1.7M15.7 13.4a3.9 3.9 0 0 1-7 1.7M15.6 8.2v2.3h-2.3M8.4 17.2v-2.3h2.3" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"/>`,eye:`<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,sound:`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" stroke-linejoin="round"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11" stroke-linecap="round"/>`,mute:`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" stroke-linejoin="round"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5" stroke-linecap="round"/>`,film:`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/>`},r=L(`span`,{class:`icon`,"aria-hidden":`true`});return r.innerHTML=`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${n[e]}</svg>`,r}function vn(e,t=``){location.hash=`#/`+e+(t?`?`+t:``)}function yn(e){return L(`nav`,{class:`navbar`,"aria-label":`AETHER`},...[[`home`,`home`,`nav_home`,`nav_home`],[`studio`,`studio`,`nav_studio`,`nav_studio_s`],[`lab`,`lab`,`nav_lab`,`nav_lab_s`],[`grimoire`,`grimoire`,`nav_grimoire`,`nav_grimoire_s`],[`analytics`,`analytics`,`nav_analytics`,`nav_analytics_s`]].map(([t,n,r,i])=>L(`a`,{href:`#/`+t,class:`nav-item`+(t===e?` on`:``),"aria-label":o(r),"aria-current":t===e?`page`:null},_n(n),L(`span`,{class:`nav-label`},o(i)))))}function bn(e,t={}){return L(`header`,{class:`topbar`},t.back?L(`a`,{href:`#/`+t.back,class:`icon-btn`,"aria-label":o(`back`)},_n(`back`)):L(`span`,{class:`icon-btn ghost`}),L(`h1`,{class:`topbar-title`},e),t.right??L(`a`,{href:`#/settings`,class:`icon-btn`,"aria-label":o(`settings`)},_n(`settings`)))}function xn(e){let t=``;for(let e=0;e<21;e++){let n=e/21*Math.PI*2*.92,r=104+e%3*3,i=130+Math.cos(n)*r,a=130+Math.sin(n)*r*.36;t+=`<circle cx="${i.toFixed(1)}" cy="${a.toFixed(1)}" r="${e%5==0?3.2:2.2}" fill="#52E5FF" opacity="${.45+e/21*.55}"/>`}let n=L(`div`,{class:`orbit`+(e?` still`:``),"aria-hidden":`true`});return n.innerHTML=`<svg viewBox="0 0 260 260" width="100%" height="100%">
    <defs>
      <radialGradient id="core" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#F1E6FF"/><stop offset="0.25" stop-color="#B892FF"/><stop offset="0.65" stop-color="#5B2BC9"/><stop offset="1" stop-color="#140A33"/></radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0.5" stop-color="#965FFF" stop-opacity="0.35"/><stop offset="1" stop-color="#965FFF" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="130" cy="130" r="120" fill="url(#glow)"/>
    <circle cx="130" cy="130" r="62" fill="url(#core)"/>
    <g class="orbit-ring" style="transform-origin:130px 130px">
      <ellipse cx="130" cy="130" rx="106" ry="38" fill="none" stroke="#F1F4FF" stroke-opacity="0.35" stroke-dasharray="560 70"/>
      ${t}
    </g>
  </svg>`,n}function Sn(n){let r=N.settings,i=ct(),s=i?i.m.classes.length:new Set(N.trials.filter(e=>e.label!==ue).map(e=>e.label)).size,c=i?xt(i.m.id).at(-1):void 0,l=c&&i?`${o(`test_acc`)} ${ln(St(c,i.m).accuracy)}`:o(`not_tested`),u=L(`button`,{class:`chip`,"aria-label":o(`lang`),onclick:()=>{let t=e.indexOf(r.lang);r.lang=e[(t+1)%e.length],a(r.lang),Te()}},t[r.lang]),d=L(`div`,{class:`fx-strip`},...[`solaris`,`abyss`,`glacia`,`voltaris`].map(e=>L(`button`,{class:`fx-sigil fx-`+e,"aria-label":e,onclick:()=>vn(`grimoire`)},gn(e,26),L(`span`,null,e[0].toUpperCase()+e.slice(1)))));return n.append(L(`div`,{class:`screen home`},L(`header`,{class:`topbar home-top`},L(`span`,{class:`logo`},`AETHER`),L(`div`,{class:`row gap8`},u,L(`a`,{href:`#/settings`,class:`icon-btn`,"aria-label":o(`settings`)},_n(`settings`)))),L(`main`,{class:`home-main`},xn(r.reduceMotion),L(`h2`,{class:`tagline`},o(`tagline`)),L(`p`,{class:`subtitle`},o(`subtitle`)),L(`button`,{class:`btn-primary`,onclick:()=>vn(i?`studio`:`lab`)},_n(i?`studio`:`lab`,20),o(i?`cta_cast`:`cta_first`)),L(`p`,{class:`home-stats mono`},`${o(`stat_classes`)} ${s} · ${o(`stat_trials`)} ${N.trials.length} · ${o(`stat_model`)} ${i?i.m.name:o(`none`)}`),L(`p`,{class:`home-stats mono dim`},l),d,i?null:L(`p`,{class:`hint`},o(`first_hint`)),L(`p`,{class:`build mono`},`${o(`build`)} ${ve}`)),yn(`home`))),()=>{}}var Cn,wn,Tn,En,er,tr,nr,rr,ir,ar=1e3,or=1001,sr=1002,cr=1003,lr=1004,ur=1005,dr=1006,fr=1007,pr=1008,mr=1009,hr=1010,gr=1011,_r=1012,vr=1013,yr=1014,br=1015,xr=1016,Sr=1017,Cr=1018,wr=1020,Tr=35902,Er=35899,ei=1021,ti=1022,ni=1023,ri=1026,ii=1027,ai=1028,oi=1029,si=1030,ci=1031,li=1033,ui=33776,di=33777,fi=33778,pi=33779,mi=35840,hi=35841,gi=35842,_i=35843,vi=36196,yi=37492,bi=37496,xi=37488,Si=37489,Ci=37490,wi=37491,Ti=37808,Ei=37809,ea=37810,ta=37811,na=37812,ra=37813,ia=37814,aa=37815,oa=37816,sa=37817,ca=37818,la=37819,ua=37820,da=37821,fa=36492,pa=36494,ma=36495,ha=36283,ga=36284,_a=36285,va=36286,ya=2300,ba=2301,xa=2302,Sa=2303,Ca=2400,wa=2401,Ta=2402,Ea=3200,eo=`srgb`,to=`srgb-linear`,no=`linear`,ro=`srgb`,io=7680,ao=35044,oo=2e3;function so(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function co(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function uo(){let e=lo(`canvas`);return e.style.display=`block`,e}var fo={};function po(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mo(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=mo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=mo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ho(...e){let t=e.join(` `);t in fo||(fo[t]=!0,R(...e))}function go(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _o={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},vo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bo=Math.PI/180,xo=180/Math.PI;function So(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yo[e&255]+yo[e>>8&255]+yo[e>>16&255]+yo[e>>24&255]+`-`+yo[t&255]+yo[t>>8&255]+`-`+yo[t>>16&15|64]+yo[t>>24&255]+`-`+yo[n&63|128]+yo[n>>8&255]+`-`+yo[n>>16&255]+yo[n>>24&255]+yo[r&255]+yo[r>>8&255]+yo[r>>16&255]+yo[r>>24&255]).toLowerCase()}function Co(e,t,n){return Math.max(t,Math.min(n,e))}function wo(e,t){return(e%t+t)%t}function To(e,t,n){return(1-n)*e+n*t}function Eo(e){return 2**Math.floor(Math.log2(e))}function es(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ts(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=es(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ns(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=es(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}nr=Symbol.iterator;var B=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Co(this.x,e.x,t.x),this.y=Co(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Co(this.x,e,t),this.y=Co(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Co(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Co(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[nr](){yield this.x,yield this.y}};Cn=B,Cn.prototype.isVector2=!0;var rs=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Co(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};rr=Symbol.iterator;var V=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(as.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(as.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Co(this.x,e.x,t.x),this.y=Co(this.y,e.y,t.y),this.z=Co(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Co(this.x,e,t),this.y=Co(this.y,e,t),this.z=Co(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Co(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return is.copy(this).projectOnVector(e),this.sub(is)}reflect(e){return this.sub(is.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Co(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[rr](){yield this.x,yield this.y,yield this.z}};wn=V,wn.prototype.isVector3=!0;var is=new V,as=new rs,H=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ho(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(os.makeScale(e,t)),this}rotate(e){return ho(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(os.makeRotation(-e)),this}translate(e,t){return ho(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(os.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tn=H,Tn.prototype.isMatrix3=!0;var os=new H,ss=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cs=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ls=function(){let e={enabled:!0,workingColorSpace:to,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=us(e.r),e.g=us(e.g),e.b=us(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ds(e.r),e.g=ds(e.g),e.b=ds(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?no:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[to]:{primaries:t,whitePoint:r,transfer:no,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:eo},outputColorSpaceConfig:{drawingBufferColorSpace:eo}},[eo]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:eo}}}),e}();function us(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ds(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fs,ps=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=lo(`canvas`)),fs.width=e.width,fs.height=e.height;let t=fs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=us(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(us(t[e]/255)*255):t[e]=us(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ms=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gs(r[t].image)):e.push(gs(r[t]))}else e=gs(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gs(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ps.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var _s=0,vs=new V,ys=class e extends vo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=or,i=or,a=dr,o=pr,s=ni,c=mr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=So(),this.name=``,this.source=new hs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vs).x}get height(){return this.source.getSize(vs).y}get depth(){return this.source.getSize(vs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x-=Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y-=Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ys.DEFAULT_IMAGE=null,ys.DEFAULT_MAPPING=300,ys.DEFAULT_ANISOTROPY=1,ir=Symbol.iterator;var bs=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Co(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Co(this.x,e.x,t.x),this.y=Co(this.y,e.y,t.y),this.z=Co(this.z,e.z,t.z),this.w=Co(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Co(this.x,e,t),this.y=Co(this.y,e,t),this.z=Co(this.z,e,t),this.w=Co(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Co(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[ir](){yield this.x,yield this.y,yield this.z,yield this.w}};En=bs,En.prototype.isVector4=!0;var xs=class extends vo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bs(0,0,e,t),this.scissorTest=!1,this.viewport=new bs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ys({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ss=class extends xs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ws=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ts=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Es.setFromMatrixColumn(e,0).length(),i=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tc,e,nc)}lookAt(e,t,n){let r=this.elements;return ac.subVectors(e,t),ac.lengthSq()===0&&(ac.z=1),ac.normalize(),rc.crossVectors(n,ac),rc.lengthSq()===0&&(Math.abs(n.z)===1?ac.x+=1e-4:ac.z+=1e-4,ac.normalize(),rc.crossVectors(n,ac)),rc.normalize(),ic.crossVectors(ac,rc),r[0]=rc.x,r[4]=ic.x,r[8]=ac.x,r[1]=rc.y,r[5]=ic.y,r[9]=ac.y,r[2]=rc.z,r[6]=ic.z,r[10]=ac.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(r[0],r[1],r[2]).length(),o=Es.set(r[4],r[5],r[6]).length(),s=Es.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ec.copy(this);let c=1/a,l=1/o,u=1/s;return ec.elements[0]*=c,ec.elements[1]*=c,ec.elements[2]*=c,ec.elements[4]*=l,ec.elements[5]*=l,ec.elements[6]*=l,ec.elements[8]*=u,ec.elements[9]*=u,ec.elements[10]*=u,t.setFromRotationMatrix(ec),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=oo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=oo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};er=Ts,er.prototype.isMatrix4=!0;var Es=new V,ec=new Ts,tc=new V(0,0,0),nc=new V(1,1,1),rc=new V,ic=new V,ac=new V,oc=new Ts,sc=new rs,cc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Co(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Co(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Co(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Co(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Co(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Co(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cc.DEFAULT_ORDER=`XYZ`;var lc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},uc=0,dc=new V,fc=new rs,pc=new Ts,mc=new V,hc=new V,gc=new V,_c=new rs,vc=new V(1,0,0),yc=new V(0,1,0),bc=new V(0,0,1),xc={type:`added`},Sc={type:`removed`},Cc={type:`childadded`,child:null},wc={type:`childremoved`,child:null},Tc=!0,Ec=!0,el=class e extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=So(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new cc,r=new rs,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ts},normalMatrix:{value:new H}}),this.matrix=new Ts,this.matrixWorld=new Ts,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.multiply(fc),this}rotateOnWorldAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.premultiply(fc),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pc.lookAt(hc,mc,this.up):pc.lookAt(mc,hc,this.up),this.quaternion.setFromRotationMatrix(pc),r&&(pc.extractRotation(r.matrixWorld),fc.setFromRotationMatrix(pc),this.quaternion.premultiply(fc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sc),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pc.multiply(e.parent.matrixWorld)),e.applyMatrix4(pc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,e,gc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,_c,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ho(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ho(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ho(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ho(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ec=e}};el.DEFAULT_UP=new V(0,1,0);var tl=class extends el{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nl={type:`move`},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},il={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},al={h:0,s:0,l:0},ol={h:0,s:0,l:0};function sl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=eo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ls.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ls.workingColorSpace){return this.r=e,this.g=t,this.b=n,ls.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ls.workingColorSpace){if(e=wo(e,1),t=Co(t,0,1),n=Co(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sl(i,r,e+1/3),this.g=sl(i,r,e),this.b=sl(i,r,e-1/3)}return ls.colorSpaceToWorking(this,r),this}setStyle(e,t=eo){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=eo){let n=il[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=eo){return ls.workingToColorSpace(cl.copy(this),e),Math.round(Co(cl.r*255,0,255))*65536+Math.round(Co(cl.g*255,0,255))*256+Math.round(Co(cl.b*255,0,255))}getHexString(e=eo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ls.workingColorSpace){ls.workingToColorSpace(cl.copy(this),t);let n=cl.r,r=cl.g,i=cl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ls.workingColorSpace){return ls.workingToColorSpace(cl.copy(this),t),e.r=cl.r,e.g=cl.g,e.b=cl.b,e}getStyle(e=eo){ls.workingToColorSpace(cl.copy(this),e);let t=cl.r,n=cl.g,r=cl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(al),this.setHSL(al.h+e,al.s+t,al.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(al),e.getHSL(ol),al.s===0&&(al.h=ol.h),ol.s===0&&(ol.h=al.h);let n=To(al.h,ol.h,t),r=To(al.s,ol.s,t),i=To(al.l,ol.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cl=new U;U.NAMES=il;var ll=class extends el{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cc,this.environmentIntensity=1,this.environmentRotation=new cc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ul=new V,dl=new V,fl=new V,pl=new V,ml=new V,hl=new V,gl=new V,_l=new V,vl=new V,yl=new V,bl=new bs,xl=new bs,Sl=new bs,Cl=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ul.subVectors(e,t),r.cross(ul);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ul.subVectors(r,t),dl.subVectors(n,t),fl.subVectors(e,t);let a=ul.dot(ul),o=ul.dot(dl),s=ul.dot(fl),c=dl.dot(dl),l=dl.dot(fl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pl)!==null&&pl.x>=0&&pl.y>=0&&pl.x+pl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pl.x),s.addScaledVector(a,pl.y),s.addScaledVector(o,pl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bl.setScalar(0),xl.setScalar(0),Sl.setScalar(0),bl.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bl,i.x),a.addScaledVector(xl,i.y),a.addScaledVector(Sl,i.z),a}static isFrontFacing(e,t,n,r){return ul.subVectors(n,t),dl.subVectors(e,t),ul.cross(dl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ul.subVectors(this.c,this.b),dl.subVectors(this.a,this.b),ul.cross(dl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ml.subVectors(r,n),hl.subVectors(i,n),_l.subVectors(e,n);let s=ml.dot(_l),c=hl.dot(_l);if(s<=0&&c<=0)return t.copy(n);vl.subVectors(e,r);let l=ml.dot(vl),u=hl.dot(vl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ml,a);yl.subVectors(e,i);let f=ml.dot(yl),p=hl.dot(yl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return gl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(gl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ml,a).addScaledVector(hl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wl=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(El.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(El.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=El.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,El):El.fromBufferAttribute(r,t),El.applyMatrix4(e.matrixWorld),this.expandByPoint(El);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,El),El.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(su),cu.subVectors(this.max,su),tu.subVectors(e.a,su),nu.subVectors(e.b,su),ru.subVectors(e.c,su),!fu(du,tu,nu,ru,cu)))return!1;iu.subVectors(nu,tu),au.subVectors(ru,nu),ou.subVectors(tu,ru);let t=[0,-iu.z,iu.y,0,-au.z,au.y,0,-ou.z,ou.y,iu.z,0,-iu.x,au.z,0,-au.x,ou.z,0,-ou.x,-iu.y,iu.x,0,-au.y,au.x,0,-ou.y,ou.x,0];return fu(t,tu,nu,ru,cu)?(lu.crossVectors(iu,au),t=[lu.x,lu.y,lu.z],fu(t,tu,nu,ru,cu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,El).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(El).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tl=[new V,new V,new V,new V,new V,new V,new V,new V],El=new V,eu=new wl,tu=new V,nu=new V,ru=new V,iu=new V,au=new V,ou=new V,su=new V,cu=new V,lu=new V,uu=new V,du=[1,0,0,0,1,0,0,0,1];function fu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uu.fromArray(e,a);let o=i.x*Math.abs(uu.x)+i.y*Math.abs(uu.y)+i.z*Math.abs(uu.z),s=t.dot(uu),c=n.dot(uu),l=r.dot(uu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pu=new V,mu=new B,hu=0,gu=class extends vo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=br,this.version=0,this._normalizationScale=e===void 0?void 0:es(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix4(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyNormalMatrix(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.transformDirection(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ts(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ns(e,this.array):Math.round(e*t)}},_u=class extends gu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vu=class extends gu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yu=class extends gu{constructor(e,t,n){super(new Float32Array(e),t,n)}},bu=new wl,xu=new V,Su=new V,Cu=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xu.subVectors(e,this.center);let t=xu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xu.copy(e.center).add(Su)),this.expandByPoint(xu.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wu=0,Tu=new Ts,Eu=new el,ed=new V,td=new wl,nd=new wl,rd=new V,id=new V,ad=new V,od=class e extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=So(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(so(e)?vu:_u)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tu.makeRotationFromQuaternion(e),this.applyMatrix4(Tu),this}rotateX(e){return Tu.makeRotationX(e),this.applyMatrix4(Tu),this}rotateY(e){return Tu.makeRotationY(e),this.applyMatrix4(Tu),this}rotateZ(e){return Tu.makeRotationZ(e),this.applyMatrix4(Tu),this}translate(e,t,n){return Tu.makeTranslation(e,t,n),this.applyMatrix4(Tu),this}scale(e,t,n){return Tu.makeScale(e,t,n),this.applyMatrix4(Tu),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ed).negate(),this.translate(ed.x,ed.y,ed.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];td.setFromBufferAttribute(n),this.morphTargetsRelative?(id.addVectors(this.boundingBox.min,td.min),ad.addVectors(this.boundingBox.max,td.max),this.boundingBox.expandByPoint(id),this.boundingBox.expandByPoint(ad)):(this.boundingBox.expandByPoint(td.min),this.boundingBox.expandByPoint(td.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(td.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nd.setFromBufferAttribute(n),this.morphTargetsRelative?(id.addVectors(td.min,nd.min),ad.addVectors(td.max,nd.max),td.expandByPoint(id),td.expandByPoint(ad)):(td.expandByPoint(nd.min),td.expandByPoint(nd.max))}td.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rd.fromBufferAttribute(a,t),o&&(ed.fromBufferAttribute(e,t),rd.add(ed)),r=Math.max(r,n.distanceToSquared(rd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rd.fromBufferAttribute(e,t),rd.normalize(),e.setXYZ(t,rd.x,rd.y,rd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gu(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sd=new V,cd=new V,ld=new H,ud=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sd.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ld.getNormalMatrix(e),r=this.coplanarPoint(sd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dd=0,fd=class extends vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=So(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ud().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pd=new V,md=new V,hd=new V,gd=new V,_d=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pd.copy(this.origin).addScaledVector(this.direction,t),pd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){md.copy(e).add(t).multiplyScalar(.5),hd.copy(t).sub(e).normalize(),gd.copy(this.origin).sub(md);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hd),o=gd.dot(this.direction),s=-gd.dot(hd),c=gd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(md).addScaledVector(hd,d),f}intersectSphere(e,t){if(e.radius<0)return null;pd.subVectors(e.center,this.origin);let n=pd.dot(this.direction),r=pd.dot(pd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vd=class extends fd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new Ts,bd=new _d,xd=new Cu,Sd=new V,Cd=new V,wd=new V,Td=new V,Ed=new V,ef=new V,tf=new V,nf=new B,rf=new B,af=new B,of=new bs,sf=new bs,cf=new V,lf=new V,uf=class extends el{constructor(e=new od,t=new vd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(of.fromBufferAttribute(a[e],t),o?sf.addScaledVector(of,r):sf.addScaledVector(of.sub(n),r))}n.add(sf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xd.copy(n.boundingSphere),xd.applyMatrix4(i),bd.copy(e.ray).recast(e.near),xd.containsPoint(bd.origin)===!1&&(bd.intersectSphere(xd,Sd)===null||bd.origin.distanceToSquared(Sd)>(e.far-e.near)**2)||(yd.copy(i).invert(),bd.copy(e.ray).applyMatrix4(yd),(n.boundingBox===null||bd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ff(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ff(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ff(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ff(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function df(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lf.copy(s),lf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lf);return c<n.near||c>n.far?null:{distance:c,point:lf.clone(),object:e}}function ff(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cd),e.getVertexAttribute(`position`,c,wd),e.getVertexAttribute(`position`,l,Td);let u=df(e,t,n,r,Cd,wd,Td,cf);if(u){let t=new V;Cl.getBarycoord(cf,Cd,wd,Td,t),i&&(e.getVertexAttribute(`uv`,s,nf),e.getVertexAttribute(`uv`,c,rf),e.getVertexAttribute(`uv`,l,af),u.uv=new B().addScaledVector(nf,t.x).addScaledVector(rf,t.y).addScaledVector(af,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nf),e.getVertexAttribute(`uv1`,c,rf),e.getVertexAttribute(`uv1`,l,af),u.uv1=new B().addScaledVector(nf,t.x).addScaledVector(rf,t.y).addScaledVector(af,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ed),e.getVertexAttribute(`normal`,c,ef),e.getVertexAttribute(`normal`,l,tf),u.normal=new V().addScaledVector(Ed,t.x).addScaledVector(ef,t.y).addScaledVector(tf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};Cl.getNormal(Cd,wd,Td,n.normal),u.face=n,u.barycoord=t}return u}var pf=class extends ys{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cr,l=cr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new Cu,hf=new B(.5,.5),gf=new V,_f=class{constructor(e=new ud,t=new ud,n=new ud,r=new ud,i=new ud,a=new ud){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mf)}intersectsSprite(e){return mf.center.set(0,0,0),mf.radius=.7071067811865476+hf.distanceTo(e.center),mf.applyMatrix4(e.matrixWorld),this.intersectsSphere(mf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gf.x=r.normal.x>0?e.max.x:e.min.x,gf.y=r.normal.y>0?e.max.y:e.min.y,gf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new Ts,yf=class e{constructor(){this.coordinateSystem=oo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _f),n[e].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _f),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bf=class extends fd{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new Ts,Sf=new _d,Cf=new Cu,wf=new V,Tf=class extends el{constructor(e=new od,t=new bf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cf.copy(n.boundingSphere),Cf.applyMatrix4(r),Cf.radius+=i,e.ray.intersectsSphere(Cf)===!1)return;xf.copy(r).invert(),Sf.copy(e.ray).applyMatrix4(xf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);wf.fromBufferAttribute(l,n),Ef(wf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)wf.fromBufferAttribute(l,a),Ef(wf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ef(e,t,n,r,i,a,o){let s=Sf.distanceSqToPoint(e);if(s<n){let n=new V;Sf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ep=class extends ys{constructor(e,t,n,r,i=dr,a=dr,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},tp=class extends ys{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},np=class extends ys{constructor(e,t,n=yr,r,i,a,o=cr,s=cr,c,l=ri,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rp=class extends np{constructor(e,t=yr,n=301,r,i,a=cr,o=cr,s,c=ri){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ip=class extends ys{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ap=class e extends od{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yu(c,3)),this.setAttribute(`normal`,new yu(l,3)),this.setAttribute(`uv`,new yu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},op=class e extends od{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new yu(i,3)),this.setAttribute(`normal`,new yu(i.slice(),3)),this.setAttribute(`uv`,new yu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sp=class e extends op{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cp=class e extends od{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yu(p,3)),this.setAttribute(`normal`,new yu(m,3)),this.setAttribute(`uv`,new yu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function lp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dp(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function up(e){let t={};for(let n=0;n<e.length;n++){let r=lp(e[n]);for(let e in r)t[e]=r[e]}return t}function dp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ls.workingColorSpace}var mp={clone:lp,merge:up},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_p=class extends fd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lp(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ts().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vp=class extends _p{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yp=class extends fd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ea,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bp=class extends fd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wa:i=e,o=2*t-n;break;case Ta:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wa:a=e,s=2*n-t;break;case Ta:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ep=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},em=class extends Cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rm(n,t,g,y,r);i[p]=tm(x,o,_,b,m)}return i}};function tm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var im=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xp(t,this.TimeBufferType),this.values=xp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xp(e.times,Array),values:xp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sp(e.settings)&&(n.settings={inTangents:xp(e.settings.inTangents,Array),outTangents:xp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new em(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Sa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sp(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&co(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function am(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}im.prototype.ValueTypeName=``,im.prototype.TimeBufferType=Float32Array,im.prototype.ValueBufferType=Float32Array,im.prototype.DefaultInterpolation=ba;var sm=class extends im{constructor(e,t,n){super(e,t,n)}};sm.prototype.ValueTypeName=`bool`,sm.prototype.ValueBufferType=Array,sm.prototype.DefaultInterpolation=ya,sm.prototype.InterpolantFactoryMethodLinear=void 0,sm.prototype.InterpolantFactoryMethodSmooth=void 0;var cm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`color`;var lm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`number`;var um=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rs.slerpFlat(i,0,a,c-o,a,c,s);return i}},dm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}};dm.prototype.ValueTypeName=`quaternion`,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends im{constructor(e,t,n){super(e,t,n)}};fm.prototype.ValueTypeName=`string`,fm.prototype.ValueBufferType=Array,fm.prototype.DefaultInterpolation=ya,fm.prototype.InterpolantFactoryMethodLinear=void 0,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`vector`;var mm=new V,hm=new rs,gm=new V,_m=class extends el{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ts,this.projectionMatrix=new Ts,this.projectionMatrixInverse=new Ts,this.coordinateSystem=oo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vm=new V,ym=new B,bm=new B,xm=class extends _m{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vm.x,vm.y).multiplyScalar(-e/vm.z),vm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vm.x,vm.y).multiplyScalar(-e/vm.z)}getViewSize(e,t){return this.getViewBounds(e,ym,bm),t.subVectors(bm,ym)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sm=class extends _m{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cm=-90,wm=1,Tm=class extends el{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xm(Cm,wm,e,t);r.layers=this.layers,this.add(r);let i=new xm(Cm,wm,e,t);i.layers=this.layers,this.add(i);let a=new xm(Cm,wm,e,t);a.layers=this.layers,this.add(a);let o=new xm(Cm,wm,e,t);o.layers=this.layers,this.add(o);let s=new xm(Cm,wm,e,t);s.layers=this.layers,this.add(s);let c=new xm(Cm,wm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Em=class extends xm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=[`__proto__`,`constructor`,`prototype`],ch=class{constructor(e,t,n){let r=n||lh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sh.includes(r)||sh.includes(n.objectIndex)||sh.includes(i)||sh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lh.Composite=ch,lh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lh.prototype.GetterByBindingType=[lh.prototype._getValue_direct,lh.prototype._getValue_array,lh.prototype._getValue_arrayElement,lh.prototype._getValue_toArray],lh.prototype.SetterByBindingTypeAndVersioning=[[lh.prototype._setValue_direct,lh.prototype._setValue_direct_setNeedsUpdate,lh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_array,lh.prototype._setValue_array_setNeedsUpdate,lh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_arrayElement,lh.prototype._setValue_arrayElement_setNeedsUpdate,lh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_fromArray,lh.prototype._setValue_fromArray_setNeedsUpdate,lh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],tr=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},tr.prototype.isMatrix2=!0;function uh(e,t,n,r){let i=dh(r);switch(n){case ei:return e*t;case ai:case oi:return e*t/i.components*i.byteLength;case si:case ci:return e*t*2/i.components*i.byteLength;case ti:return e*t*3/i.components*i.byteLength;case ni:case li:return e*t*4/i.components*i.byteLength;case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hi:case _i:return Math.max(e,16)*Math.max(t,8)/4;case mi:case gi:return Math.max(e,8)*Math.max(t,8)/2;case vi:case yi:case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bi:case Ci:case wi:case Ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ei:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fa:case pa:case ma:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ha:case ga:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _a:case va:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dh(e){switch(e){case mr:case hr:return{byteLength:1,components:1};case _r:case gr:case xr:return{byteLength:2,components:1};case Sr:case Cr:return{byteLength:2,components:4};case yr:case vr:case br:return{byteLength:4,components:1};case Tr:case Er:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ph(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var mh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},hh=class extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ap(5,5,5),i=new _p({name:`CubemapFromEquirect`,uniforms:lp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=dr),new Tm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tm(1,10,null),this._boxMesh=new uf(new ap(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _h(e,t,n){return new hh(e,{minFilter:pr,generateMipmaps:t,type:xr,colorSpace:to,depthBuffer:n})}function vh(e,t,n){return new _p({name:e,uniforms:t,vertexShader:mh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yh(e){return vh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bh(e){return vh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xh=256,Sh=256,Ch=512,wh=class{constructor(e){this._cubeMapGenerator=new gh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Eo(6/i),16),xh),o=Math.min(2*a,Sh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_h(a,!1,!1),n.texture.minFilter=dr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Th());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eo(n),Sh),Ch);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_h(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Th(){return vh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Eh={basic:{uniforms:up([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:mh.meshbasic_vert,fragmentShader:mh.meshbasic_frag},lambert:{uniforms:up([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:mh.meshlambert_vert,fragmentShader:mh.meshlambert_frag},phong:{uniforms:up([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mh.meshphong_vert,fragmentShader:mh.meshphong_frag},standard:{uniforms:up([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mh.meshphysical_vert,fragmentShader:mh.meshphysical_frag},toon:{uniforms:up([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:mh.meshtoon_vert,fragmentShader:mh.meshtoon_frag},matcap:{uniforms:up([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:mh.meshmatcap_vert,fragmentShader:mh.meshmatcap_frag},points:{uniforms:up([W.points,W.fog]),vertexShader:mh.points_vert,fragmentShader:mh.points_frag},dashed:{uniforms:up([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mh.linedashed_vert,fragmentShader:mh.linedashed_frag},depth:{uniforms:up([W.common,W.displacementmap]),vertexShader:mh.depth_vert,fragmentShader:mh.depth_frag},normal:{uniforms:up([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:mh.meshnormal_vert,fragmentShader:mh.meshnormal_frag},sprite:{uniforms:up([W.sprite,W.fog]),vertexShader:mh.sprite_vert,fragmentShader:mh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mh.background_vert,fragmentShader:mh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:mh.backgroundCube_vert,fragmentShader:mh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mh.cube_vert,fragmentShader:mh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mh.equirect_vert,fragmentShader:mh.equirect_frag},distance:{uniforms:up([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mh.distance_vert,fragmentShader:mh.distance_frag},shadow:{uniforms:up([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:mh.shadow_vert,fragmentShader:mh.shadow_frag}};Eh.physical={uniforms:up([Eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:mh.meshphysical_vert,fragmentShader:mh.meshphysical_frag};var eg={r:0,b:0,g:0},tg=new Ts,ng=new H;ng.set(-1,0,0,0,1,0,0,0,1);function rg(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(eg,pp(e)),n.buffers.color.setClear(eg.r,eg.g,eg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uf(new ap(1,1,1),new _p({name:`BackgroundCubeMaterial`,uniforms:lp(Eh.backgroundCube.uniforms),vertexShader:Eh.backgroundCube.vertexShader,fragmentShader:Eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ng),l.material.toneMapped=ls.getTransfer(i.colorSpace)!==ro,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uf(new cp(2,2),new _p({name:`BackgroundMaterial`,uniforms:lp(Eh.background.uniforms),vertexShader:Eh.background.vertexShader,fragmentShader:Eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ls.getTransfer(i.colorSpace)!==ro,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ig(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ag(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function og(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ud,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cg=256,lg=3,ug=20,dg=256,fg=16,pg=3,mg=new V,hg=new U,gg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hg));let h=new Tm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cg,Eo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_h(e,!1,!1),n=Math.log2(e)-lg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_h(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=vg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _g(){return vh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vg(){return vh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yg(){return vh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ho(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vu:_u)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tg(e,t,n){let r=new WeakMap,i=new bs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cs(h,p,m,u);g.type=br,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Eg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var e_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function t_(e,t,n,r,i,a){let o=new Ss(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new od;u.setAttribute(`position`,new yu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yu([0,2,0,0,2,0],2));let d=new vp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new uf(u,d),p=new Sm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ss(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}),c=new Ss(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new np(t,n),a===!0&&(l.format=ii,l.type=wr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ls.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=e_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var n_=new ys,r_=new np(1,1),i_=new rp(1),a_=new Cs,o_=new ws,s_=new tp,c_=[],l_=[],u_=new Float32Array(16),d_=new Float32Array(9),f_=new Float32Array(4);function p_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=c_[i];if(a===void 0&&(a=new Float32Array(i),c_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function m_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function h_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function g_(e,t){let n=l_[t];n===void 0&&(n=new Int32Array(t),l_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function __(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2fv(this.addr,t),h_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(m_(n,t))return;e.uniform3fv(this.addr,t),h_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4fv(this.addr,t),h_(n,t)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;f_.set(r),e.uniformMatrix2fv(this.addr,!1,f_),h_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;d_.set(r),e.uniformMatrix3fv(this.addr,!1,d_),h_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),h_(n,t)}else{if(m_(n,r))return;u_.set(r),e.uniformMatrix4fv(this.addr,!1,u_),h_(n,r)}}function w_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2iv(this.addr,t),h_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m_(n,t))return;e.uniform3iv(this.addr,t),h_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4iv(this.addr,t),h_(n,t)}}function t1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m_(n,t))return;e.uniform2uiv(this.addr,t),h_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m_(n,t))return;e.uniform3uiv(this.addr,t),h_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m_(n,t))return;e.uniform4uiv(this.addr,t),h_(n,t)}}function a1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?a1(r_):n_,n.setTexture2D(t||a,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||o_,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?a1(i_):s_,n.setTextureCube(t||a,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||a_,i)}function u1(e){switch(e){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return b_;case 35674:return x_;case 35675:return S_;case 35676:return C_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return r1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}function d1(e,t){e.uniform1fv(this.addr,t)}function f1(e,t){let n=p_(t,this.size,2);e.uniform2fv(this.addr,n)}function p1(e,t){let n=p_(t,this.size,3);e.uniform3fv(this.addr,n)}function m1(e,t){let n=p_(t,this.size,4);e.uniform4fv(this.addr,n)}function h1(e,t){let n=p_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g1(e,t){let n=p_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _1(e,t){let n=p_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v1(e,t){e.uniform1iv(this.addr,t)}function y1(e,t){e.uniform2iv(this.addr,t)}function b1(e,t){e.uniform3iv(this.addr,t)}function x1(e,t){e.uniform4iv(this.addr,t)}function S1(e,t){e.uniform1uiv(this.addr,t)}function C1(e,t){e.uniform2uiv(this.addr,t)}function w1(e,t){e.uniform3uiv(this.addr,t)}function T1(e,t){e.uniform4uiv(this.addr,t)}function E1(e,t,n){let r=this.cache,i=t.length,a=g_(n,i),o;m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?a1(r_):n_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=g_(n,i);m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||o_,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=g_(n,i),o;m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?a1(i_):s_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=g_(n,i);m_(r,a)||(e.uniform1iv(this.addr,a),h_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||a_,a[e])}function r0(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}var i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u1(t.type)}},a0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r0(t.type)}},o0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s0=/(\w+)(\])?(\[|\.)?/g;function c0(e,t){e.seq.push(t),e.map[t.id]=t}function l0(e,t,n){let r=e.name,i=r.length;for(s0.lastIndex=0;;){let a=s0.exec(r),o=s0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c0(n,l===void 0?new i0(s,e,t):new a0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o0(s),c0(n,e)),n=e}}}var u0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f0=37297,p0=0;function m0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var h0=new H;function g0(e){ls._getMatrix(h0,ls.workingColorSpace,e);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch(ls.getTransfer(e)){case no:return[t,`LinearTransferOETF`];case ro:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+m0(e.getShaderSource(t),r)}return i}var v0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y0=new V;function b0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function x0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function S0(e){return e!==``}function C0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function E0(e){return e.replace(T0,ev)}function ev(e,t){let n=mh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return E0(n)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nv(e){return e.replace(tv,rv)}function rv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function iv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var av={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ov={302:`ENVMAP_MODE_REFRACTION`},sv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return av[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ov[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:sv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S0).join(`
`),p=b0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S0).join(`
`)).length>0&&(g+=`
`)):(h=[iv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S0).join(`
`),g=[iv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mh.colorspace_pars_fragment,function(e,t){let n=g0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ls.getLuminanceCoefficients(y0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y0.x.toFixed(4)}, ${y0.y.toFixed(4)}, ${y0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S0).join(`
`)),o=E0(o),o=C0(o,n),o=w0(o,n),s=E0(s),s=C0(s,n),s=w0(s,n),o=nv(o),s=nv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d0(i,i.VERTEX_SHADER,v),x=d0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_0(i,b,`vertex`),n=_0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u0(i,m),w=x0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lv=0,uv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dv(e),t.set(e,n)),n}},dv=class{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}};function fv(e,t,n,r,i,a){let o=new lc,s=new uv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,N=i.sheen>0,be=i.transmission>0,xe=me&&!!i.anisotropyMap,Se=he&&!!i.clearcoatMap,Ce=he&&!!i.clearcoatNormalMap,we=he&&!!i.clearcoatRoughnessMap,P=ge&&!!i.diffuseRoughnessMap,Te=ye&&!!i.iridescenceMap,Ee=ye&&!!i.iridescenceThicknessMap,et=N&&!!i.sheenColorMap,F=N&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=be&&!!i.transmissionMap,it=be&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ls.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?dt.length-1:null,envMapSize:ae?dt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:xe,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:ge,diffuseRoughnessMap:P,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:N,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:nt,transmission:be,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ls.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&ls.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Eh[t];n=mp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new cv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function pv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function mv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||mv),r.length>1&&r.sort(t||hv),i.length>1&&i.sort(t||hv)}}}function _v(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new gv,e.set(t,[i])):n>=r.length?(i=new gv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function vv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var bv=0;function xv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sv(e){let t=new vv,n=yv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new Ts,o=new Ts;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(xv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=bv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Cv(e){let t=new Sv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function wv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cv(e),t.set(n,[a])):r>=i.length?(a=new Cv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ey=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ty=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ny=new Ts,ry=new V,iy=new V;function ay(e,t,n){let r=new _f,i=new B,a=new B,o=new bs,s=new yp,c=new bp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _p({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Tv,fragmentShader:Ev}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new od;m.setAttribute(`position`,new gu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new uf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ss(i.x,i.y,{format:si,type:xr,minFilter:dr,magFilter:dr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new np(i.x,i.y,br),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ri,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr}else l.isPointLight?(d.map=new hh(i.x),d.map.depthTexture=new rp(i.x,yr)):(d.map=new Ss(i.x,i.y),d.map.depthTexture=new np(i.x,i.y,yr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ri,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=dr,d.map.depthTexture.magFilter=dr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ry.setFromMatrixPosition(l.matrixWorld),e.position.copy(ry),iy.copy(e.position),iy.add(ey[t]),e.up.copy(ty[t]),e.lookAt(iy),e.updateMatrixWorld(),n.makeTranslation(-ry.x,-ry.y,-ry.z),ny.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ny,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ss(i.x,i.y,{format:si,type:xr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function oy(e,t){let n=new function(){let t=!1,n=new bs,r=null,i=new bs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_o[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new bs().fromArray(ne),ae=new bs().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function sy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):lo(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?no:ls.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[ar]:e.REPEAT,[or]:e.CLAMP_TO_EDGE,[sr]:e.MIRRORED_REPEAT},oe={[cr]:e.NEAREST,[lr]:e.NEAREST_MIPMAP_NEAREST,[ur]:e.NEAREST_MIPMAP_LINEAR,[dr]:e.LINEAR,[fr]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ho(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=cr,s=s!==1003&&s!==1006&&a.mipmaps.length>0?lr:cr),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=be(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ii,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=uh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=uh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ii,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function N(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ls.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&N(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(N(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=N,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function cy(e,t){return{convert:function(n,r=``){let i,a=ls.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ip(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _p({vertexShader:ly,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uf(new cp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fy=class extends vo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new dy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new xm;T.viewport=new bs;let E=new xm;E.viewport=new bs;let D=[T,E],O=new Em,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ii:ri,a=_.stencil?wr:yr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ss(d.textureWidth,d.textureHeight,{format:ni,type:mr,depthTexture:new np(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ss(f.framebufferWidth,f.framebufferHeight,{format:ni,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new fh;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new xm,o.layers.enable(n),o.viewport=new bs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ip,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},py=new Ts,my=new H;my.set(-1,0,0,0,1,0,0,0,1);function hy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(my),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function gy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vy=null;function yy(){return vy===null&&(vy=new pf(_y,16,16,si,xr),vy.name=`DFG_LUT`,vy.minFilter=dr,vy.magFilter=dr,vy.wrapS=or,vy.wrapT=or,vy.generateMipmaps=!1,vy.needsUpdate=!0),vy}var by=class{constructor(e={}){let{canvas:t=uo(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([li,ci,oi]),g=new Set([mr,yr,_r,wr,Sr,Cr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=eo;let j=0,ee=0,M=null,te=-1,ne=null,re=new bs,ie=new bs,ae=null,oe=new U(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new bs(0,0,ce,le),me=new bs(0,0,ce,le),he=!1,ge=new _f,_e=new yf,ve=!1,ye=!1,N=new Ts,be=new V,xe=new bs,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?ue:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),z(`WebGLRenderer: `+e.message),e}function bt(){Ee=new xg(P),Ee.init(),_t=new cy(P,Ee),et=new og(P,Ee,e,_t),F=new oy(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new wg(P),I=new pv,nt=new sy(P,Ee,F,I,et,_t,tt),rt=new bg(T),it=new ph(P),vt=new ig(P,it),at=new Sg(P,it,tt,vt),ot=new Eg(P,at,it,vt,tt),mt=new Tg(P,et,nt),dt=new sg(I),st=new fv(T,rt,Ee,et,vt,dt),ct=new hy(T,I),lt=new _v,ut=new wv(Ee),pt=new rg(T,rt,F,ot,p,s),ft=new ay(T,ot,et),yt=new gy(P,tt,et,F),ht=new ag(P,Ee,tt),gt=new Cg(P,Ee,tt),tt.programs=st.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=lt,T.shadowMap=ft,T.state=F,T.info=tt}m!==1009&&(w=new t_(m,t.width,t.height,o,r,i));let xt=new fy(T,P);this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){xt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.viewport(re.copy(pe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),F.scissor(ie.copy(me).multiplyScalar(we()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){F.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=pt.getClearColor(),r=pt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w!==null&&w.dispose(),pt.dispose(),lt.dispose(),ut.dispose(),nt.dispose(),I.dispose(),rt.dispose(),ot.dispose(),at.dispose(),vt.dispose(),yt.dispose(),st.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,tn),xt.removeEventListener(`sessionend`,nn),rn.stop()};function St(e){e.preventDefault(),po(`WebGLRenderer: Context Lost.`),E=!0}function Ct(){po(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;bt(),tt.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function wt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;vt.setup(i,r,s,n,c);let h,g=ht;if(c!==null&&(h=it.get(c),(g=gt).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=dt.init(this.clippingPlanes,ye))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&ft.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new fh;rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,xt.setAnimationLoop(e),e===null?rn.stop():rn.start()},xt.addEventListener(`sessionstart`,tn),xt.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=xt.enabled===!0&&xt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(t),t=xt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(N,oo,t.reversedDepth),ye=this.localClippingEnabled,ve=dt.init(this.clippingPlanes,ye),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,T.sortObjects)}an(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(Ce=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1)&&pt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(ft.render(i,e,t),ve===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Ce&&pt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];L(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Ce&&pt.render(e),L(b,e,t)}M!==null&&ee===0&&(nt.updateMultisampleRenderTarget(M),nt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),vt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),ve===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function an(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(N);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(N)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function L(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ss(1,1,{generateMipmaps:!0,type:e?xr:mr,minFilter:pr,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ls.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&pt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&dt.setGlobalState(T.clippingPlanes,r),sn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=Se),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ls.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,nt),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,nt),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,nt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&mt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=yy()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&ct.refreshFogUniforms(j,a),ct.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}u0.upload(P,fn(v),j,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u0.upload(P,fn(v),j,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];yt.update(n,w),yt.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function gn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=gn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,_t.convert(c),_t.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=gn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,_t.convert(u),_t.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await go(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_t.convert(t.format),_=_t.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ls._getDrawingBufferColorSpace(e),t.unpackColorSpace=ls._getUnpackColorSpace()}};function xy(e){"@babel/helpers - typeof";return xy=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},xy(e)}function Sy(e,t){if(xy(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(xy(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function G(e,t,n){return(t=function(e){var t=Sy(e,`string`);return xy(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Cy(e){return e===`NotAllowedError`||e===`SecurityError`?`denied`:e===`NotReadableError`||e===`AbortError`?`busy`:e===`NotFoundError`?`notfound`:`busy`}var K=new class{constructor(){G(this,`video`,void 0),G(this,`stream`,null),G(this,`facing`,`user`),G(this,`deviceId`,``),G(this,`state`,`off`),G(this,`error`,null),G(this,`streamId`,0),G(this,`listeners`,new Set),G(this,`startToken`,0);let e=document.createElement(`video`);e.setAttribute(`playsinline`,``),e.setAttribute(`muted`,``),e.muted=!0,e.autoplay=!0,e.className=`cam-video`,this.video=e}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e()}get mirrored(){return this.facing===`user`}async start(e=this.facing,t=!1){let n=++this.startToken,r=this.deviceId;if(this.stopTracks(),this.facing=e,this.error=null,!window.isSecureContext)return this.fail(`insecure`);if(!navigator.mediaDevices?.getUserMedia)return this.fail(`unsupported`);let i=navigator.mediaDevices;this.state=`starting`,this.emit();let a=N.settings.quality===`lite`?{width:{ideal:640},height:{ideal:480}}:{width:{ideal:1280},height:{ideal:720}},o=async e=>{try{return await i.getUserMedia({audio:!1,video:e})}catch(t){if(t?.name!==`NotReadableError`&&t?.name!==`AbortError`||(await new Promise(e=>setTimeout(e,400)),n!==this.startToken))throw t;return i.getUserMedia({audio:!1,video:e})}},s=null;try{s=await o({facingMode:t?{exact:e}:{ideal:e},...a})}catch(e){if(n!==this.startToken)return!1;if(e?.name!==`OverconstrainedError`)return this.fail(Cy(e?.name));try{if(t){let e=(await i.enumerateDevices()).find(e=>e.kind===`videoinput`&&e.deviceId&&e.deviceId!==r);if(n!==this.startToken||!e||!r)return!1;s=await o({deviceId:{exact:e.deviceId},...a})}else s=await o(!0)}catch(e){return n===this.startToken&&this.fail(Cy(e?.name))}}if(n!==this.startToken)return s.getTracks().forEach(e=>e.stop()),!1;this.stream=s;let c=s.getVideoTracks()[0]?.getSettings?.();this.deviceId=c?.deviceId??``,(c?.facingMode===`user`||c?.facingMode===`environment`)&&(this.facing=c.facingMode),this.video.srcObject=s;try{await this.video.play()}catch{}return await new Promise(e=>{if(this.video.readyState>=2&&this.video.videoWidth)return e();let t=()=>{this.video.removeEventListener(`loadeddata`,t),e()};this.video.addEventListener(`loadeddata`,t),setTimeout(e,3e3)}),n===this.startToken&&(this.streamId++,this.state=`on`,N.settings.facing!==this.facing&&(N.settings.facing=this.facing,Te()),this.emit(),!0)}fail(e){return this.state=`error`,this.error=e,this.emit(),!1}stopTracks(){if(this.stream)for(let e of this.stream.getTracks())e.stop();this.stream=null,this.video.srcObject=null}stop(){this.startToken++;let e=this.state;this.stopTracks(),this.streamId++,this.state=`off`,e!==`off`&&this.emit()}async switch(){if(this.state!==`on`)return!0;let e=this.facing;return await this.start(e===`user`?`environment`:`user`,!0)||this.state!==`starting`?!0:(await this.start(e),!1)}},wy=typeof self<`u`?self:{};function Ty(){throw Error(`Invalid UTF8`)}function Ey(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var e2,t2,n2=typeof TextDecoder<`u`,r2,i2=typeof TextEncoder<`u`;function a2(e){if(i2)e=(r2||(r2=new TextEncoder)).encode(e);else{let n=0,r=new Uint8Array(3*e.length);for(let i=0;i<e.length;i++){var t=e.charCodeAt(i);if(t<128)r[n++]=t;else{if(t<2048)r[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&i<e.length){let a=e.charCodeAt(++i);if(a>=56320&&a<=57343){t=1024*(t-55296)+a-56320+65536,r[n++]=t>>18|240,r[n++]=t>>12&63|128,r[n++]=t>>6&63|128,r[n++]=63&t|128;continue}i--}t=65533}r[n++]=t>>12|224,r[n++]=t>>6&63|128}r[n++]=63&t|128}}e=n===r.length?r:r.subarray(0,n)}return e}var o2,s2;e:{for(var c2=[`CLOSURE_FLAGS`],l2=wy,u2=0;u2<c2.length;u2++)if((l2=l2[c2[u2]])==null){s2=null;break e}s2=l2}var d2,f2=s2&&s2[610401301];o2=f2!=null&&f2;var p2=wy.navigator;function m2(e){return!!o2&&!!d2&&d2.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function h2(e){var t;return(t=wy.navigator)&&(t=t.userAgent)||(t=``),t.indexOf(e)!=-1}function g2(){return!!o2&&!!d2&&d2.brands.length>0}function _2(){return g2()?m2(`Chromium`):(h2(`Chrome`)||h2(`CriOS`))&&!(!g2()&&h2(`Edge`))||h2(`Silk`)}function v2(e){return v2[` `](e),e}d2=p2&&p2.userAgentData||null,v2[` `]=function(){};var y2=!g2()&&(h2(`Trident`)||h2(`MSIE`));!h2(`Android`)||_2(),_2(),h2(`Safari`)&&(_2()||!g2()&&h2(`Coast`)||!g2()&&h2(`Opera`)||!g2()&&h2(`Edge`)||(g2()?m2(`Microsoft Edge`):h2(`Edg/`))||g2()&&m2(`Opera`));var b2={},x2=null;function S2(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):`=.`.indexOf(e[t-1])!=-1&&(n=`=.`.indexOf(e[t-2])==-1?n-1:n-2);let r=new Uint8Array(n),i=0;return function(e,t){function n(t){for(;r<e.length;){let t=e.charAt(r++),n=x2[t];if(n!=null)return n;if(!/^[\s\xa0]*$/.test(t))throw Error(`Unknown base64 encoding at char: `+t)}return t}C2();let r=0;for(;;){let e=n(-1),r=n(0),i=n(64),a=n(64);if(a===64&&e===-1)break;t(e<<2|r>>4),i!=64&&(t(r<<4&240|i>>2),a!=64&&t(i<<6&192|a))}}(e,(function(e){r[i++]=e})),i===n?r:r.subarray(0,i)}function C2(){if(!x2){x2={};var e=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.split(``),t=[`+/=`,`+/`,`-_=`,`-_.`,`-_`];for(let n=0;n<5;n++){let r=e.concat(t[n].split(``));b2[n]=r;for(let e=0;e<r.length;e++){let t=r[e];x2[t]===void 0&&(x2[t]=e)}}}}var w2=typeof Uint8Array<`u`,T2=!y2&&typeof btoa==`function`;function E2(e){if(!T2){var t;t===void 0&&(t=0),C2(),t=b2[t];var n=Array(Math.floor(e.length/3)),r=t[64]||``;let c=0,l=0;for(;c<e.length-2;c+=3){var i=e[c],a=e[c+1],o=e[c+2],s=t[i>>2];i=t[(3&i)<<4|a>>4],a=t[(15&a)<<2|o>>6],o=t[63&o],n[l++]=s+i+a+o}switch(s=0,o=r,e.length-c){case 2:o=t[(15&(s=e[c+1]))<<2]||r;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|s>>4]+o+r}return n.join(``)}for(t=``,n=0,r=e.length-10240;n<r;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var e4=/[-_.]/g,t4={"-":`+`,_:`/`,".":`=`};function n4(e){return t4[e]||``}function r4(e){if(!T2)return S2(e);e4.test(e)&&(e=e.replace(e4,n4)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function i4(e){return w2&&e!=null&&e instanceof Uint8Array}var a4={};function o4(){return l4||(l4=new c4(null,a4))}function s4(e){d4(a4);var t=e.g;return(t=t==null||i4(t)?t:typeof t==`string`?r4(t):null)==null?t:e.g=t}var c4=class{h(){return new Uint8Array(s4(this)||0)}constructor(e,t){if(d4(t),this.g=e,e!=null&&e.length===0)throw Error(`ByteString should be constructed with non-empty values`)}},l4,u4;function d4(e){if(e!==a4)throw Error(`illegal external caller`)}function f4(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function p4(e){return f4(e=Error(e),`warning`),e}var m4=typeof Symbol==`function`&&typeof Symbol()==`symbol`,h4=new Set;function g4(e,t,n=!1,r=!1){return e=typeof Symbol==`function`&&typeof Symbol()==`symbol`?r&&Symbol.for&&e?Symbol.for(e):e==null?Symbol():Symbol(e):t,n&&h4.add(e),e}var _4=g4(`jas`,void 0,!0,!0),v4=g4(void 0,`0di`),y4=g4(void 0,`2ex`),b4=g4(void 0,`1oa`,!0),x4=g4(void 0,Symbol(),!0),q=m4?_4:`Ga`,S4={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},C4=Object.defineProperties;function w4(e,t){m4||q in e||C4(e,S4),e[q]|=t}function T4(e,t){m4||q in e||C4(e,S4),e[q]=t}function E4(e){return w4(e,34),e}function e3(e,t){T4(t,-30975&e)}function t3(e,t){T4(t,-30941&(34|e))}function n3(){return typeof BigInt==`function`}function r3(e){return Array.prototype.slice.call(e)}var i3,a3={},o3={};function s3(e){return!(!e||typeof e!=`object`||e.Ia!==o3)}function c3(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&e.constructor===Object}function l3(e,t){if(e!=null){if(typeof e==`string`)e=e?new c4(e,a4):o4();else if(e.constructor!==c4){if(i4(e))e=e.length?new c4(new Uint8Array(e),a4):o4();else{if(!t)throw Error();e=void 0}}}return e}function u3(e){return!(!Array.isArray(e)||e.length)&&!!(1&e[q])}var d3=[];function f3(e){if(2&e)throw Error()}T4(d3,55),i3=Object.freeze(d3);var p3=class e{constructor(e,t,n){this.l=0,this.g=e,this.h=t,this.m=n}next(){if(this.l<this.g.length){let e=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,e):e}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}};function m3(e){return x4?e[x4]:void 0}var h3=Object.freeze({});function g3(e){return e.Qa=!0,e}var _3=g3((e=>typeof e==`number`)),v3=g3((e=>typeof e==`string`)),y3=g3((e=>typeof e==`boolean`)),b3=typeof wy.BigInt==`function`&&typeof wy.BigInt(0)==`bigint`,x3=g3((e=>b3?e>=C3&&e<=T3:e[0]===`-`?E3(e,S3):E3(e,w3))),S3=(-(2**53-1)).toString(),C3=b3?BigInt(-(2**53-1)):void 0,w3=(2**53-1).toString(),T3=b3?BigInt(2**53-1):void 0;function E3(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(r>i)return!1;if(r<i)return!0}}var e6=typeof Uint8Array.prototype.slice==`function`,t6,n6=0,r6=0;function i6(e){let t=e>>>0;n6=t,r6=(e-t)/4294967296>>>0}function a6(e){if(e<0){i6(-e);let[t,n]=f6(n6,r6);n6=t>>>0,r6=n>>>0}else i6(e)}function o6(e){let t=t6||(t6=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),r6=0,n6=t.getUint32(0,!0)}function s6(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:l6(e,t)}function c6(e,t){let n=0x80000000&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=s6(e,t))==`number`?n?-e:e:n?`-`+e:e}function l6(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=``+(4294967296*t+e);else n3()?n=``+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(0xffffff&e)+6777216*(n=0xffffff&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+u6(n)+u6(e));return n}function u6(e){return e=String(e),`0000000`.slice(e.length)+e}function d6(e){if(e.length<16)a6(Number(e));else if(n3())e=BigInt(e),n6=Number(e&BigInt(0xffffffff))>>>0,r6=Number(e>>BigInt(32)&BigInt(0xffffffff));else{let t=+(e[0]===`-`);r6=n6=0;let n=e.length;for(let r=t,i=(n-t)%6+t;i<=n;r=i,i+=6){let t=Number(e.slice(r,i));r6*=1e6,(n6=1e6*n6+t)>=4294967296&&(r6+=Math.trunc(n6/4294967296),r6>>>=0,n6>>>=0)}if(t){let[e,t]=f6(n6,r6);n6=e,r6=t}}}function f6(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}var p6=typeof BigInt==`function`?BigInt.asIntN:void 0,m6=typeof BigInt==`function`?BigInt.asUintN:void 0,h6=Number.isSafeInteger,g6=Number.isFinite,_6=Math.trunc;function v6(e){return e==null||typeof e==`number`?e:e===`NaN`||e===`Infinity`||e===`-Infinity`?Number(e):void 0}function y6(e){return e==null||typeof e==`boolean`?e:typeof e==`number`?!!e:void 0}var b6=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function x6(e){switch(typeof e){case`bigint`:return!0;case`number`:return g6(e);case`string`:return b6.test(e);default:return!1}}function S6(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return g6(e)?0|e:void 0}function C6(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return g6(e)?e>>>0:void 0}function w6(e){if(e[0]===`-`)return!1;let t=e.length;return t<20||t===20&&Number(e.substring(0,6))<184467}function T6(e){return e=_6(e),h6(e)||(a6(e),e=c6(n6,r6)),e}function E6(e){var t=_6(Number(e));if(h6(t))return String(t);if((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),t=e.length,!(e[0]===`-`?t<20||t===20&&Number(e.substring(0,7))>-922337:t<19||t===19&&Number(e.substring(0,6))<922337)){if(d6(e),e=n6,0x80000000&(t=r6)){if(n3())e=``+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,r]=f6(e,t);e=`-`+l6(n,r)}}else e=l6(e,t)}return e}function eb(e){return e==null?e:typeof e==`bigint`?(x3(e)?e=Number(e):(e=p6(64,e),e=x3(e)?Number(e):String(e)),e):x6(e)?typeof e==`number`?T6(e):E6(e):void 0}function tb(e){if(e==null)return e;var t=typeof e;if(t===`bigint`)return String(m6(64,e));if(x6(e)){if(t===`string`)return t=_6(Number(e)),h6(t)&&t>=0?e=String(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),w6(e)||(d6(e),e=l6(n6,r6))),e;if(t===`number`)return(e=_6(e))>=0&&h6(e)?e:function(e){if(e<0){a6(e);var t=l6(n6,r6);return e=Number(t),h6(e)?e:t}return w6(t=String(e))?t:(a6(e),s6(n6,r6))}(e)}}function nb(e){if(typeof e!=`string`)throw Error();return e}function rb(e){if(e!=null&&typeof e!=`string`)throw Error();return e}function ib(e){return e==null||typeof e==`string`?e:void 0}function ab(e,t,n,r){if(typeof e==`object`&&e&&e.W===a3)return e;if(!Array.isArray(e))return n?2&r?((e=t[v4])||(E4((e=new t).u),e=t[v4]=e),t=e):t=new t:t=void 0,t;let i=n=0|e[q];return i===0&&(i|=32&r),(i|=2&r)!==n&&T4(e,i),new t(e)}function ob(e,t,n){if(t)e:{if(!x6(t=e))throw p4(`int64`);switch(typeof t){case`string`:t=E6(t);break e;case`bigint`:if(e=t=p6(64,t),v3(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(_3(e)&&!Number.isSafeInteger(e))throw Error(String(e));t=b3?BigInt(t):y3(t)?t?`1`:`0`:v3(t)?t.trim()||`0`:String(t);break e;default:t=T6(t)}}else t=eb(e);return typeof(n=(e=t)??(n?0:void 0))==`string`&&h6(t=+n)?t:n}var sb={},cb=function(){try{return v2(new class extends Map{constructor(){super()}}),!1}catch{return!0}}(),lb=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,t){return this.g.set(e,t),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,t){return this.g.forEach(e,t)}[Symbol.iterator](){return this.entries()}},ub=cb?(Object.setPrototypeOf(lb.prototype,Map.prototype),Object.defineProperties(lb.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),lb):class extends Map{constructor(){super()}};function db(e){return e}function fb(e){if(2&e.L)throw Error(`Cannot mutate an immutable Map`)}var pb=class extends ub{constructor(e,t,n=db,r=db){super();let i=0|e[q];i|=64,T4(e,i),this.L=i,this.S=t,this.R=n,this.Y=this.S?mb:r;for(let a=0;a<e.length;a++){let o=e[a],s=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=r(o[1],!1,!0,void 0,void 0,i),super.set(s,c)}}na(e=hb){if(this.size!==0)return this.X(e)}X(e=hb){let t=[],n=super.entries();for(var r;!(r=n.next()).done;)(r=r.value)[0]=e(r[0]),r[1]=e(r[1]),t.push(r);return t}clear(){fb(this),super.clear()}delete(e){return fb(this),super.delete(this.R(e,!0,!1))}entries(){return new p3(this.ma(),gb,this)}keys(){return this.Ha()}values(){return new p3(this.ma(),pb.prototype.get,this)}forEach(e,t){super.forEach(((n,r)=>{e.call(t,this.get(r),r,this)}))}set(e,t){return fb(this),(e=this.R(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Y(t,!0,!0,this.S,!1,this.L))}Na(e){let t=this.R(e[0],!1,!0);e=e[1],e=this.S?e===void 0?null:e:this.Y(e,!1,!0,void 0,!1,this.L),super.set(t,e)}has(e){return super.has(this.R(e,!1,!1))}get(e){e=this.R(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.S;return n?((n=this.Y(t,!1,!0,n,this.ra,this.L))!==t&&super.set(e,n),n):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function mb(e,t,n,r,i,a){return e=ab(e,r,n,a),i&&(e=r8(e)),e}function hb(e){return e}function gb(e){return[e,this.get(e)]}var _b,vb,yb;function bb(){return _b||(_b=new pb(E4([]),void 0,void 0,void 0,sb))}function xb(e,t,n,r,i){if(e!=null){if(Array.isArray(e))e=u3(e)?void 0:i&&2&e[q]?e:Sb(e,t,n,r!==void 0,i);else if(c3(e)){let a={};for(let o in e)a[o]=xb(e[o],t,n,r,i);e=a}else e=t(e,r);return e}}function Sb(e,t,n,r,i){let a=r||n?0|e[q]:0,o=r?!!(32&a):void 0;r=r3(e);for(let e=0;e<r.length;e++)r[e]=xb(r[e],t,n,o,i);return n&&((e=m3(e))&&(r[x4]=r3(e)),n(a,r)),r}function Cb(e){return xb(e,wb,void 0,void 0,!1)}function wb(e){return e.W===a3?e.toJSON():e instanceof pb?e.na(Cb):function(e){switch(typeof e){case`number`:return isFinite(e)?e:String(e);case`bigint`:return x3(e)?Number(e):String(e);case`boolean`:return+!!e;case`object`:if(e){if(Array.isArray(e)){if(u3(e))return}else{if(i4(e))return E2(e);if(e instanceof c4){let t=e.g;return t==null?``:typeof t==`string`?t:e.g=E2(t)}if(e instanceof pb)return e.na()}}}return e}(e)}function Tb(e){return Sb(e,wb,void 0,void 0,!1)}function Eb(e,t,n){return e=e8(e,t[0],t[1],n?1:2),t!==vb&&n&&w4(e,16384),e}function e8(e,t,n,r){if(e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-33521665&i|(1023&t)<<15)}else{if(!Array.isArray(e))throw Error(`narr`);if(2048&(i=0|e[q]))throw Error(`farr`);if(64&i)return e;if(r===1||r===2||(i|=64),n&&(i|=512,n!==e[0]))throw Error(`mid`);e:{if(r=(n=e).length){let e=r-1;if(c3(n[e])){if((t=e-(512&(i|=256)?0:-1))>=1024)throw Error(`pvtlmt`);i=-33521665&i|(1023&t)<<15;break e}}if(t){if((t=Math.max(t,r-(512&i?0:-1)))>1024)throw Error(`spvt`);i=-33521665&i|(1023&t)<<15}}}return T4(e,i),e}function t8(e,t,n=t3){if(e!=null){if(w2&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var r=0|e[q];return 2&r?e:(t&&(t=r===0||!!(32&r)&&!(64&r||!(16&r))),t?(T4(e,-12293&(34|r)),e):Sb(e,t8,4&r?t3:n,!0,!0))}return e.W===a3?e=2&(r=0|(n=e.u)[q])?e:new e.constructor(n8(n,r,!0)):e instanceof pb&&!(2&e.L)&&(n=E4(e.X(t8)),e=new pb(n,e.S,e.R,e.Y)),e}}function n8(e,t,n){let r=n||2&t?t3:e3,i=!!(32&t);return e=function(e,t,n){let r=r3(e);var i=r.length;let a=256&t?r[i-1]:void 0;for(i+=a?-1:0,t=512&t?1:0;t<i;t++)r[t]=n(r[t]);if(a){t=r[t]={};for(let e in a)t[e]=n(a[e])}return(e=m3(e))&&(r[x4]=r3(e)),r}(e,t,(e=>t8(e,i,r))),w4(e,32|(n?2:0)),e}function r8(e){let t=e.u,n=0|t[q];return 2&n?new e.constructor(n8(t,n,!1)):e}function i8(e,t){return a8(e=e.u,0|e[q],t)}function a8(e,t,n,r){if(n===-1)return null;var i=n+(512&t?0:-1);let a=e.length-1;return i>=a&&256&t?e[a][n]:r&&256&t&&(t=e[a][n])!=null?(e[i]!=null&&y4!=null&&((i=(e=u4??(u4={}))[y4]||0)>=4||(e[y4]=i+1,f4(e=Error(),`incident`),function(e){wy.setTimeout((()=>{throw e}),0)}(e))),t):i<=a?e[i]:void 0}function o8(e,t,n){let r=e.u,i=0|r[q];return f3(i),s8(r,i,t,n),e}function s8(e,t,n,r){let i=512&t?0:-1,a=n+i;var o=e.length-1;return a>=o&&256&t?(e[o][n]=r,t):a<=o?(e[a]=r,256&t&&n in(e=e[o])&&delete e[n],t):(r!==void 0&&(n>=(o=t>>15&1023||536870912)?r!=null&&(e[o+i]={[n]:r},T4(e,t|=256)):e[a]=r),t)}function c8(e,t){let n=0|(e=e.u)[q],r=a8(e,n,t),i=v6(r);return i!=null&&i!==r&&s8(e,n,t,i),i}function l8(e){let t=0|(e=e.u)[q],n=a8(e,t,1),r=l3(n,!0);return r!=null&&r!==n&&s8(e,t,1,r),r}function u8(){return h3===void 0?2:4}function d8(e,t,n,r,i){let a=e.u,o=2&(e=0|a[q])?1:r;i=!!i;let s=0|(r=f8(a,e,t))[q];if(!(4&s)){4&s&&(r=r3(r),s=tx(s,e),e=s8(a,e,t,r));let i=0,o=0;for(;i<r.length;i++){let e=n(r[i]);e!=null&&(r[o++]=e)}o<i&&(r.length=o),s=p8(s,e),n=-4097&(20|s),s=n&=-8193,T4(r,s),2&s&&Object.freeze(r)}return o===1||o===4&&32&s?m8(s)||(i=s,(s|=2)!==i&&T4(r,s),Object.freeze(r)):(o===2&&m8(s)&&(r=r3(r),s=tx(s,e),s=nx(s,e,i),T4(r,s),e=s8(a,e,t,r)),m8(s)||(t=s,(s=nx(s,e,i))!==t&&T4(r,s))),r}function f8(e,t,n,r){return e=a8(e,t,n,r),Array.isArray(e)?e:i3}function p8(e,t){return e===0&&(e=tx(e,t)),1|e}function m8(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function h8(e){e=r3(e);for(let t=0;t<e.length;t++){let n=e[t]=r3(e[t]);Array.isArray(n[1])&&(n[1]=E4(n[1]))}return e}function g8(e,t,n,r){let i=0|(e=e.u)[q];f3(i),s8(e,i,t,(r===`0`?Number(n)===0:n===r)?void 0:n)}function _8(e,t,n,r,i){f3(t);var a=!(!(64&t)&&16384&t);let o=(i=f8(e,t,n,i))!==i3;if(a||!o){let s=a=o?0|i[q]:0;(!o||2&s||m8(s)||4&s&&!(32&s))&&(i=r3(i),s=tx(s,t),t=s8(e,t,n,i)),s=-13&p8(s,t),(s=nx(r?-17&s:16|s,t,!0))!==a&&T4(i,s)}return i}function v8(e,t){var n=dw;return x8(y8(e=e.u),e,0|e[q],n)===t?t:-1}function y8(e){if(m4)return e[b4]??(e[b4]=new Map);if(b4 in e)return e[b4];let t=new Map;return Object.defineProperty(e,b4,{value:t}),t}function b8(e,t,n,r){let i=y8(e),a=x8(i,e,t,n);return a!==r&&(a&&(t=s8(e,t,a)),i.set(n,r)),t}function x8(e,t,n,r){let i=e.get(r);if(i!=null)return i;i=0;for(let e=0;e<r.length;e++){let a=r[e];a8(t,n,a)!=null&&(i!==0&&(n=s8(t,n,i)),i=a)}return e.set(r,i),i}function S8(e,t,n,r){let i,a=0|e[q];if((r=a8(e,a,n,r))!=null&&r.W===a3)return(t=r8(r))!==r&&s8(e,a,n,t),t.u;if(Array.isArray(r)){let e=0|r[q];i=2&e?Eb(n8(r,e,!1),t,!0):64&e?r:Eb(i,t,!0)}else i=Eb(void 0,t,!0);return i!==r&&s8(e,a,n,i),i}function C8(e,t,n,r){let i=0|(e=e.u)[q];return(t=ab(r=a8(e,i,n,r),t,!1,i))!==r&&t!=null&&s8(e,i,n,t),t}function w8(e,t,n,r=!1){if((t=C8(e,t,n,r))==null)return t;if(!(2&(r=0|(e=e.u)[q]))){let i=r8(t);i!==t&&s8(e,r,n,t=i)}return t}function T8(e,t,n,r,i,a,o){e=e.u;var s=!!(2&t);let c=s?1:i;a=!!a,o&&(o=!s);var l=0|(i=f8(e,t,r))[q];if(!(s=!!(4&l))){var u=i,d=t;let e=!!(2&(l=p8(l,t)));e&&(d|=2);let r=!e,a=!0,o=0,s=0;for(;o<u.length;o++){let t=ab(u[o],n,!1,d);if(t instanceof n){if(!e){let e=!!(2&t.u[q]);r&&(r=!e),a&&(a=e)}u[s++]=t}}s<o&&(u.length=s),l|=4,l=a?16|l:-17&l,T4(u,l=r?8|l:-9&l),e&&Object.freeze(u)}if(o&&!(8&l||!i.length&&(c===1||c===4&&32&l))){for(m8(l)&&(i=r3(i),l=tx(l,t),t=s8(e,t,r,i)),n=i,o=l,u=0;u<n.length;u++)(l=n[u])!==(d=r8(l))&&(n[u]=d);o|=8,T4(n,o=n.length?-17&o:16|o),l=o}return c===1||c===4&&32&l?m8(l)||(t=l,(l|=!i.length||16&l&&(!s||32&l)?2:2048)!==t&&T4(i,l),Object.freeze(i)):(c===2&&m8(l)&&(T4(i=r3(i),l=nx(l=tx(l,t),t,a)),t=s8(e,t,r,i)),m8(l)||(r=l,(l=nx(l,t,a))!==r&&T4(i,l))),i}function E8(e,t,n){let r=0|e.u[q];return T8(e,r,t,n,u8(),!1,!(2&r))}function J(e,t,n,r){return r??(r=void 0),o8(e,n,r)}function ex(e,t,n,r){r??(r=void 0);e:{let i=0|(e=e.u)[q];if(f3(i),r==null){let r=y8(e);if(x8(r,e,i,n)!==t)break e;r.set(n,0)}else i=b8(e,i,n,t);s8(e,i,t,r)}}function tx(e,t){return-2049&(e=32|(2&t?2|e:-3&e))}function nx(e,t,n){return 32&t&&n||(e&=-33),e}function rx(e,t,n,r){let i=0|e.u[q];f3(i),e=T8(e,i,n,t,2,!0),r=r??new n,e.push(r),e[q]=2&r.u[q]?-9&e[q]:-17&e[q]}function ix(e,t){return S6(i8(e,t))}function ax(e,t){return ib(i8(e,t))}function ox(e,t){return c8(e,t)??0}function sx(e,t,n){if(n!=null&&typeof n!=`boolean`)throw e=typeof n,Error(`Expected boolean but got ${e==`object`?n?Array.isArray(n)?`array`:e:`null`:e}: ${n}`);o8(e,t,n)}function cx(e,t,n){if(n!=null){if(typeof n!=`number`||!g6(n))throw p4(`int32`);n|=0}o8(e,t,n)}function Y(e,t,n){if(n!=null&&typeof n!=`number`)throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);o8(e,t,n)}function lx(e,t,n){{let o=e.u,s=0|o[q];if(f3(s),n==null)s8(o,s,t);else{var r=e=0|n[q],i=m8(e),a=i||Object.isFrozen(n);for(i||(e=0),a||(n=r3(n),r=0,e=nx(e=tx(e,s),s,!0),a=!1),e|=21,i=0;i<n.length;i++){let t=n[i],o=nb(t);Object.is(t,o)||(a&&(n=r3(n),r=0,e=nx(e=tx(e,s),s,!0),a=!1),n[i]=o)}e!==r&&(a&&(n=r3(n),e=nx(e=tx(e,s),s,!0)),T4(n,e)),s8(o,s,t,n)}}}function ux(e,t,n){f3(0|e.u[q]),d8(e,t,ib,2,!0).push(nb(n))}function dx(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function fx(){return Error(`Failed to read varint, encoding is invalid.`)}function px(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function mx(e){if(typeof e==`string`)return{buffer:r4(e),N:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Uint8Array)return{buffer:e,N:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),N:!1};if(e.constructor===c4)return{buffer:s4(e)||new Uint8Array,N:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),N:!1};throw Error(`Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers`)}function hx(e,t){let n,r=0,i=0,a=0,o=e.h,s=e.g;do n=o[s++],r|=(127&n)<<a,a+=7;while(a<32&&128&n);for(a>32&&(i|=(127&n)>>4),a=3;a<32&&128&n;a+=7)n=o[s++],i|=(127&n)<<a;if(Cx(e,s),n<128)return t(r>>>0,i>>>0);throw fx()}function gx(e){let t=0,n=e.g,r=n+10,i=e.h;for(;n<r;){let r=i[n++];if(t|=r,!(128&r))return Cx(e,n),!!(127&t)}throw fx()}function _x(e){let t=e.h,n=e.g,r=t[n++],i=127&r;if(128&r&&(r=t[n++],i|=(127&r)<<7,128&r&&(r=t[n++],i|=(127&r)<<14,128&r&&(r=t[n++],i|=(127&r)<<21,128&r&&(r=t[n++],i|=r<<28,128&r&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw fx();return Cx(e,n),i}function vx(e){return _x(e)>>>0}function yx(e){var t=e.h;let n=e.g,r=t[n],i=t[n+1],a=t[n+2];return t=t[n+3],Cx(e,e.g+4),(r|0|i<<8|a<<16|t<<24)>>>0}function bx(e){var t=yx(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?1401298464324817e-60*e*t:e*2**(n-150)*(t+8388608)}function xx(e){return _x(e)}function Sx(e,t,{ba:n=!1}={}){e.ba=n,t&&(t=mx(t),e.h=t.buffer,e.m=t.N,e.j=0,e.l=e.h.length,e.g=e.j)}function Cx(e,t){if(e.g=t,t>e.l)throw px(e.l,t)}function wx(e,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,r=n+t;if(r>e.l)throw px(t,e.l-n);return e.g=r,n}function Tx(e,t){if(t==0)return o4();var n=wx(e,t);return e.ba&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array:e6?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?o4():new c4(n,a4)}pb.prototype.toJSON=void 0,pb.prototype.Ia=o3;var Ex=[];function e5(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=vx(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5))throw dx(n,e.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function t5(e){switch(e.h){case 0:e.h==0?gx(e.g):t5(e);break;case 1:Cx(e=e.g,e.g+8);break;case 2:if(e.h!=2)t5(e);else{var t=vx(e.g);Cx(e=e.g,e.g+t)}break;case 5:Cx(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!e5(e))throw Error(`Unmatched start-group tag: stream EOF`);if(e.h==4){if(e.m!=t)throw Error(`Unmatched end-group tag`);break}t5(e)}break;default:throw dx(e.h,e.l)}}function n5(e,t,n){let r=e.g.l,i=vx(e.g),a=e.g.g+i,o=a-r;if(o<=0&&(e.g.l=a,n(t,e,void 0,void 0,void 0),o=a-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${i} bytes, instead read ${i-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=a,e.g.l=r,t}function r5(e){var t=vx(e.g),n=wx(e=e.g,t);if(e=e.h,n2){var r,i=e;(r=t2)||(r=t2=new TextDecoder(`utf-8`,{fatal:!0})),t=n+t,i=n===0&&t===i.length?i:i.subarray(n,t);try{var a=r.decode(i)}catch(e){if(e2===void 0){try{r.decode(new Uint8Array([128]))}catch{}try{r.decode(new Uint8Array([97])),e2=!0}catch{e2=!1}}throw!e2&&(t2=void 0),e}}else{t=(a=n)+t,n=[];let s,c=null;for(;a<t;){var o=e[a++];o<128?n.push(o):o<224?a>=t?Ty():(s=e[a++],o<194||(192&s)!=128?(a--,Ty()):n.push((31&o)<<6|63&s)):o<240?a>=t-1?Ty():(s=e[a++],(192&s)!=128||o===224&&s<160||o===237&&s>=160||(192&(r=e[a++]))!=128?(a--,Ty()):n.push((15&o)<<12|(63&s)<<6|63&r)):o<=244?a>=t-2?Ty():(s=e[a++],(192&s)!=128||s-144+(o<<28)>>30||(192&(r=e[a++]))!=128||(192&(i=e[a++]))!=128?(a--,Ty()):(o=(7&o)<<18|(63&s)<<12|(63&r)<<6|63&i,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Ty(),n.length>=8192&&(c=Ey(c,n),n.length=0)}a=Ey(c,n)}return a}function i5(e){let t=vx(e.g);return Tx(e.g,t)}function a5(e,t,n){var r=vx(e.g);for(r=e.g.g+r;e.g.g<r;)n.push(t(e.g))}var o5=[];function s5(e){return e}var c5;function l5(e,t,n){t.g?t.m(e,t.g,t.h,n):t.m(e,t.h,n)}var X=class{constructor(e,t){this.u=e8(e,t)}toJSON(){let e=!c5;try{return e&&(c5=Tb),u5(this)}finally{e&&(c5=void 0)}}l(){var e=oE;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.u;return new this.constructor(n8(e,0|e[q],!1))}N(){return!!(2&this.u[q])}};function u5(e){var t=e.u;{t=(e=c5(t))!==t;let l=e.length;if(l){var n=e[l-1],r=c3(n);r?l--:n=void 0;var i=e;if(r){e:{var a,o=n,s=!1;if(o)for(let e in o)isNaN(+e)?(a??(a={}))[e]=o[e]:(r=o[e],Array.isArray(r)&&(u3(r)||s3(r)&&r.size===0)&&(r=null),r??(s=!0),r!=null&&((a??(a={}))[e]=r));if(s||(a=o),a)for(let e in a){s=a;break e}s=null}o=s==null?n!=null:s!==n}for(;l>0&&((a=i[l-1])==null||u3(a)||s3(a)&&a.size===0);l--)var c=!0;(i!==e||o||c)&&(t?(c||o||s)&&(i.length=l):i=Array.prototype.slice.call(i,0,l),s&&i.push(s)),c=i}else c=e}return c}function d5(e){return e?/^\d+$/.test(e)?(d6(e),new f5(n6,r6)):null:p5||(p5=new f5(0,0))}X.prototype.W=a3,X.prototype.toString=function(){try{return c5=s5,u5(this).toString()}finally{c5=void 0}};var f5=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},p5;function m5(e){return e?/^-?\d+$/.test(e)?(d6(e),new h5(n6,r6)):null:g5||(g5=new h5(0,0))}var h5=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},g5;function _5(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function v5(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function y5(e,t){if(t>=0)v5(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function b5(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function x5(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function S5(e,t,n){v5(e.g,8*t+n)}function C5(e,t){return S5(e,t,2),t=e.g.end(),x5(e,t),t.push(e.h),t}function w5(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function T5(e,t,n){S5(e,t,2),v5(e.g,n.length),x5(e,e.g.end()),x5(e,n)}function E5(e,t,n,r){n!=null&&(t=C5(e,t),r(n,e),w5(e,t))}function e7(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var t7=e7(),n7=e7(),r7=e7(),i7=e7(),a7=e7(),o7=e7(),s7=e7(),c7=e7(),l7=e7(),u7=class{constructor(e,t,n){this.g=e,this.h=t,e=t7,this.l=!!e&&n===e||!1}};function d7(e,t){return new u7(e,t,t7)}function f7(e,t,n,r,i){E5(e,n,C7(t,r),i)}var p7=d7((function(e,t,n,r,i){return e.h===2&&(n5(e,S8(t,r,n),i),!0)}),f7),m7=d7((function(e,t,n,r,i){return e.h===2&&(n5(e,S8(t,r,n,!0),i),!0)}),f7),h7=Symbol(),g7=Symbol(),_7=Symbol(),v7=Symbol(),y7,b7;function x7(e,t,n,r){var i=r[e];if(i)return i;(i={}).Pa=r,i.V=function(e){switch(typeof e){case`boolean`:return vb||(vb=[0,void 0,!0]);case`number`:return e>0?void 0:e===0?yb||(yb=[0,void 0]):[-e,void 0];case`string`:return[0,e];case`object`:return e}}(r[0]);var a=r[1];let o=1;a&&a.constructor===Object&&(i.ga=a,typeof(a=r[++o])==`function`&&(i.la=!0,y7??(y7=a),b7??(b7=r[o+1]),a=r[o+=2]));let s={};for(;a&&Array.isArray(a)&&a.length&&typeof a[0]==`number`&&a[0]>0;){for(var c=0;c<a.length;c++)s[a[c]]=a;a=r[++o]}for(c=1;a!==void 0;){let e;typeof a==`number`&&(c+=a,a=r[++o]);var l=void 0;if(a instanceof u7?e=a:(e=p7,o--),e?.l){a=r[++o],l=r;var u=o;typeof a==`function`&&(a=a(),l[u]=a),l=a}for(u=c+1,typeof(a=r[++o])==`number`&&a<0&&(u-=a,a=r[++o]);c<u;c++){let r=s[c];l?n(i,c,e,l,r):t(i,c,e,r)}}return r[e]=i}function S7(e){return Array.isArray(e)?e[0]instanceof u7?e:[m7,e]:[e,void 0]}function C7(e,t){return e instanceof X?e.u:Array.isArray(e)?Eb(e,t,!1):void 0}function w7(e,t,n,r){let i=n.g;e[t]=r?(e,t,n)=>i(e,t,n,r):i}function T7(e,t,n,r,i){let a=n.g,o,s;e[t]=(e,t,n)=>a(e,t,n,s||(s=x7(g7,w7,T7,r).V),o||(o=E7(r)),i)}function E7(e){let t=e[_7];if(t!=null)return t;let n=x7(g7,w7,T7,e);return t=n.la?(e,t)=>y7(e,t,n):(e,t)=>{let r=0|e[q];for(;e5(t)&&t.h!=4;){var i=t.m,a=n[i];if(a==null){var o=n.ga;o&&(o=o[i])&&(o=e9(o))!=null&&(a=n[i]=o)}a!=null&&a(t,e,i)||(i=(a=t).l,t5(a),a.fa?a=void 0:(o=a.g.g-i,a.g.g=i,a=Tx(a.g,o)),i=e,a&&((o=i[x4])?o.push(a):i[x4]=[a]))}return 16384&r&&E4(e),!0},e[_7]=t}function e9(e){let t=(e=S7(e))[0].g;if(e=e[1]){let n=E7(e),r=x7(g7,w7,T7,e).V;return(e,i,a)=>t(e,i,a,r,n)}return t}function t9(e,t,n){e[t]=n.h}function n9(e,t,n,r){let i,a,o=n.h;e[t]=(e,t,n)=>o(e,t,n,a||(a=x7(h7,t9,n9,r).V),i||(i=r9(r)))}function r9(e){let t=e[v7];if(!t){let n=x7(h7,t9,n9,e);t=(e,t)=>i9(e,t,n),e[v7]=t}return t}function i9(e,t,n){for(var r=0|e[q],i=512&r?0:-1,a=e.length,o=512&r?1:0,s=a+(256&r?-1:0);o<s;o++){let r=e[o];if(r==null)continue;let a=o-i,s=a9(n,a);s&&s(t,r,a)}if(256&r){r=e[a-1];for(let e in r)i=+e,Number.isNaN(i)||(a=r[i])!=null&&(s=a9(n,i))&&s(t,a,i)}if(e=m3(e))for(x5(t,t.g.end()),n=0;n<e.length;n++)x5(t,s4(e[n])||new Uint8Array)}function a9(e,t){var n=e[t];if(n)return n;if((n=e.ga)&&(n=n[t])){var r=(n=S7(n))[0].h;if(n=n[1]){let t=r9(n),i=x7(h7,t9,n9,n).V;n=e.la?b7(i,t):(e,n,a)=>r(e,n,a,i,t)}else n=r;return e[t]=n}}function o9(e,t){if(Array.isArray(t)){var n=0|t[q];if(4&n)return t;for(var r=0,i=0;r<t.length;r++){let n=e(t[r]);n!=null&&(t[i++]=n)}return i<r&&(t.length=i),T4(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}function s9(e,t,n){return new u7(e,t,n)}function c9(e,t,n){return new u7(e,t,n)}function l9(e,t,n){s8(e,0|e[q],t,n)}var u9=d7((function(e,t,n,r,i){return e.h===2&&(e=n5(e,Eb([void 0,void 0],r,!0),i),f3(r=0|t[q]),(i=a8(t,r,n))instanceof pb?2&i.L?((i=i.X()).push(e),s8(t,r,n,i)):i.Na(e):Array.isArray(i)?(2&i[q]&&s8(t,r,n,i=h8(i)),i.push(e)):s8(t,r,n,[e]),!0)}),(function(e,t,n,r,i){if(t instanceof pb)t.forEach(((t,a)=>{E5(e,n,Eb([a,t],r,!1),i)}));else if(Array.isArray(t))for(let a=0;a<t.length;a++){let o=t[a];Array.isArray(o)&&E5(e,n,Eb(o,r,!1),i)}}));function d9(e,t,n){if((t=function(e){if(e==null)return e;let t=typeof e;if(t===`bigint`)return String(p6(64,e));if(x6(e)){if(t===`string`)return E6(e);if(t===`number`)return T6(e)}}(t))!=null&&(typeof t==`string`&&m5(t),t!=null))switch(S5(e,n,0),typeof t){case`number`:e=e.g,a6(t),_5(e,n6,r6);break;case`bigint`:n=BigInt.asUintN(64,t),n=new h5(Number(n&BigInt(0xffffffff)),Number(n>>BigInt(32))),_5(e.g,n.h,n.g);break;default:n=m5(t),_5(e.g,n.h,n.g)}}function f9(e,t,n){(t=S6(t))!=null&&t!=null&&(S5(e,n,0),y5(e.g,t))}function p9(e,t,n){(t=y6(t))!=null&&(S5(e,n,0),e.g.g.push(+!!t))}function m9(e,t,n){(t=ib(t))!=null&&T5(e,n,a2(t))}function h9(e,t,n,r,i){E5(e,n,C7(t,r),i)}function g9(e,t,n){(t=t==null||typeof t==`string`||i4(t)||t instanceof c4?t:void 0)!=null&&T5(e,n,mx(t).buffer)}function _9(e,t,n){return(e.h===5||e.h===2)&&(t=_8(t,0|t[q],n,!1,!1),e.h==2?a5(e,bx,t):t.push(bx(e.g)),!0)}var v9=s9((function(e,t,n){if(e.h!==1)return!1;var r=e.g;e=yx(r);let i=yx(r);r=2*(i>>31)+1;let a=i>>>20&2047;return e=4294967296*(0xfffff&i)+e,l9(t,n,a==2047?e?NaN:1/0*r:a==0?5e-324*r*e:r*2**(a-1075)*(e+0x10000000000000)),!0}),(function(e,t,n){(t=v6(t))!=null&&(S5(e,n,1),e=e.g,(n=t6||(t6=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),n6=n.getUint32(0,!0),r6=n.getUint32(4,!0),b5(e,n6),b5(e,r6))}),e7()),y9=s9((function(e,t,n){return e.h===5&&(l9(t,n,bx(e.g)),!0)}),(function(e,t,n){(t=v6(t))!=null&&(S5(e,n,5),e=e.g,o6(t),b5(e,n6))}),s7),b9=c9(_9,(function(e,t,n){if((t=o9(v6,t))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(S5(r,i,5),r=r.g,o6(a),b5(r,n6))}}),s7),x9=c9(_9,(function(e,t,n){if((t=o9(v6,t))!=null&&t.length){S5(e,n,2),v5(e.g,4*t.length);for(let r=0;r<t.length;r++)n=e.g,o6(t[r]),b5(n,n6)}}),s7),S9=s9((function(e,t,n){return e.h===0&&(l9(t,n,hx(e.g,c6)),!0)}),d9,o7),C9=s9((function(e,t,n){return e.h===0&&(l9(t,n,(e=hx(e.g,c6))===0?void 0:e),!0)}),d9,o7),w9=s9((function(e,t,n){return e.h===0&&(l9(t,n,hx(e.g,s6)),!0)}),(function(e,t,n){if((t=tb(t))!=null&&(typeof t==`string`&&d5(t),t!=null))switch(S5(e,n,0),typeof t){case`number`:e=e.g,a6(t),_5(e,n6,r6);break;case`bigint`:n=BigInt.asUintN(64,t),n=new f5(Number(n&BigInt(0xffffffff)),Number(n>>BigInt(32))),_5(e.g,n.h,n.g);break;default:n=d5(t),_5(e.g,n.h,n.g)}}),e7()),T9=s9((function(e,t,n){return e.h===0&&(l9(t,n,_x(e.g)),!0)}),f9,i7),E9=c9((function(e,t,n){return(e.h===0||e.h===2)&&(t=_8(t,0|t[q],n,!1,!1),e.h==2?a5(e,_x,t):t.push(_x(e.g)),!0)}),(function(e,t,n){if((t=o9(S6,t))!=null&&t.length){n=C5(e,n);for(let n=0;n<t.length;n++)y5(e.g,t[n]);w5(e,n)}}),i7),eS=s9((function(e,t,n){return e.h===0&&(l9(t,n,(e=_x(e.g))===0?void 0:e),!0)}),f9,i7),tS=s9((function(e,t,n){return e.h===0&&(l9(t,n,gx(e.g)),!0)}),p9,n7),nS=s9((function(e,t,n){return e.h===0&&(l9(t,n,!1===(e=gx(e.g))?void 0:e),!0)}),p9,n7),rS=c9((function(e,t,n){return e.h===2&&(e=r5(e),_8(t,0|t[q],n,!1).push(e),!0)}),(function(e,t,n){if((t=o9(ib,t))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&T5(r,i,a2(a))}}),r7),iS=s9((function(e,t,n){return e.h===2&&(l9(t,n,(e=r5(e))===``?void 0:e),!0)}),m9,r7),aS=s9((function(e,t,n){return e.h===2&&(l9(t,n,r5(e)),!0)}),m9,r7),oS=function(e,t,n=t7){return new u7(e,t,n)}((function(e,t,n,r,i){return e.h===2&&(r=Eb(void 0,r,!0),_8(t,0|t[q],n,!0).push(r),n5(e,r,i),!0)}),(function(e,t,n,r,i){if(Array.isArray(t))for(let a=0;a<t.length;a++)h9(e,t[a],n,r,i)})),sS=d7((function(e,t,n,r,i,a){return e.h===2&&(b8(t,0|t[q],a,n),n5(e,t=S8(t,r,n),i),!0)}),h9),cS=s9((function(e,t,n){return e.h===2&&(l9(t,n,i5(e)),!0)}),g9,c7),lS=c9((function(e,t,n){return(e.h===0||e.h===2)&&(t=_8(t,0|t[q],n,!1,!1),e.h==2?a5(e,vx,t):t.push(vx(e.g)),!0)}),(function(e,t,n){if((t=o9(C6,t))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(S5(r,i,0),v5(r.g,a))}}),a7),uS=s9((function(e,t,n){return e.h===0&&(l9(t,n,(e=vx(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=C6(t))!=null&&t!=null&&(S5(e,n,0),v5(e.g,t))}),a7),dS=s9((function(e,t,n){return e.h===0&&(l9(t,n,_x(e.g)),!0)}),(function(e,t,n){(t=S6(t))!=null&&(t=parseInt(t,10),S5(e,n,0),y5(e.g,t))}),l7),fS=class{constructor(e,t){this.h=e,this.g=t,this.l=w8,this.m=J,this.defaultValue=void 0}};function pS(e,t){return new fS(e,t)}function mS(e,t){return(n,r)=>{if(o5.length){let e=o5.pop();e.o(r),Sx(e.g,n,r),n=e}else n=new class{constructor(e,t){if(Ex.length){let n=Ex.pop();Sx(n,e,t),e=n}else e=new class{constructor(e,t){this.h=null,this.m=!1,this.g=this.l=this.j=0,Sx(this,e,t)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(e,t);this.g=e,this.l=this.g.g,this.h=this.m=-1,this.o(t)}o({fa:e=!1}={}){this.fa=e}}(n,r);try{let r=new e,a=r.u;E7(t)(a,n);var i=r}finally{n.g.clear(),n.m=-1,n.h=-1,o5.length<100&&o5.push(n)}return i}}function hS(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let e=this.g;return this.g=[],e}}}};i9(this.u,t,x7(h7,t9,n9,e)),x5(t,t.g.end());let n=new Uint8Array(t.h),r=t.l,i=r.length,a=0;for(let e=0;e<i;e++){let t=r[e];n.set(t,a),a+=t.length}return t.l=[n],n}}var gS=class extends X{constructor(e){super(e)}},_S=[0,iS,s9((function(e,t,n){return e.h===2&&(l9(t,n,(e=i5(e))===o4()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof X){let r=t.Ra;r&&(t=r(t))!=null&&T5(e,n,mx(t).buffer);return}if(Array.isArray(t))return}g9(e,t,n)}),c7)],vS,yS=globalThis.trustedTypes;function bS(e){vS===void 0&&(vS=function(){let e=null;if(!yS)return e;try{let t=e=>e;e=yS.createPolicy(`goog#html`,{createHTML:t,createScript:t,createScriptURL:t})}catch{}return e}());var t=vS;return new class{constructor(e){this.g=e}toString(){return this.g+``}}(t?t.createScriptURL(e):e)}function xS(e,...t){if(t.length===0)return bS(e[0]);let n=e[0];for(let r=0;r<t.length;r++)n+=encodeURIComponent(t[r])+e[r+1];return bS(n)}var SS=[0,T9,dS,tS,-1,E9,dS,-1],CS=class extends X{constructor(e){super(e)}},wS=[0,tS,aS,tS,dS,-1,c9((function(e,t,n){return(e.h===0||e.h===2)&&(t=_8(t,0|t[q],n,!1,!1),e.h==2?a5(e,xx,t):t.push(_x(e.g)),!0)}),(function(e,t,n){if((t=o9(S6,t))!=null&&t.length){n=C5(e,n);for(let n=0;n<t.length;n++)y5(e.g,t[n]);w5(e,n)}}),l7),aS,-1,[0,tS,-1],dS,tS,-1],TS=[0,aS,-2],ES=class extends X{constructor(e){super(e)}},eC=[0],tC=[0,T9,tS,1,tS,-3],nC=class extends X{constructor(e){super(e,2)}},rC={};rC[336783863]=[0,aS,tS,-1,T9,[0,[1,2,3,4,5,6,7,8],sS,eC,sS,wS,sS,TS,sS,tC,sS,SS,sS,[0,aS,-2],sS,[0,aS,dS],sS,[0,dS,aS]],[0,aS],tS,[0,[1,3],[2,4],sS,[0,E9],-1,sS,[0,rS],-1,oS,[0,aS,-1]],aS];var iC=[0,C9,-1,nS,-3,C9,E9,iS,eS,C9,-1,nS,eS,nS,-2,iS];function aC(e,t){g8(e,2,rb(t),``)}function oC(e,t){ux(e,3,t)}function sC(e,t){ux(e,4,t)}var cC=class extends X{constructor(e){super(e,500)}o(e){return J(this,0,7,e)}},lC=[-1,{}],uC=[0,aS,1,lC],dC=[0,aS,rS,lC];function fC(e,t){rx(e,1,cC,t)}function pC(e,t){ux(e,10,t)}function mC(e,t){ux(e,15,t)}var hC=class extends X{constructor(e){super(e,500)}o(e){return J(this,0,1001,e)}},gC=[-500,oS,[-500,iS,-1,rS,-3,[-2,rC,tS],oS,_S,eS,-1,uC,dC,oS,[0,iS,nS],iS,iC,eS,rS,987,rS],4,oS,[-500,aS,-1,[-1,{}],998,aS],oS,[-500,aS,rS,-1,[-2,{},tS],997,rS,-1],eS,oS,[-500,aS,rS,lC,998,rS],rS,eS,uC,dC,oS,[0,iS,-1,lC],rS,-2,iC,iS,-1,nS,[0,nS,uS],978,lC,oS,_S];hC.prototype.g=hS(gC);var _C=mS(hC,gC),vC=class extends X{constructor(e){super(e)}},yC=class extends X{constructor(e){super(e)}g(){return E8(this,vC,1)}},bC=[0,oS,[0,T9,y9,aS,-1]],xC=mS(yC,bC),SC=class extends X{constructor(e){super(e)}},CC=class extends X{constructor(e){super(e)}},wC=class extends X{constructor(e){super(e)}h(){return w8(this,SC,2)}g(){return E8(this,CC,5)}},TC=mS(class extends X{constructor(e){super(e)}},[0,rS,E9,x9,[0,dS,[0,T9,-3],[0,y9,-3],[0,T9,-1,[0,oS,[0,T9,-2]]],oS,[0,y9,-1,aS,y9]],aS,-1,S9,oS,[0,T9,y9],rS,S9]),EC=class extends X{constructor(e){super(e)}},ew=mS(class extends X{constructor(e){super(e)}},[0,oS,[0,y9,-4]]),tw=class extends X{constructor(e){super(e)}},nw=mS(class extends X{constructor(e){super(e)}},[0,oS,[0,y9,-4]]),rw=class extends X{constructor(e){super(e)}},iw=[0,T9,-1,x9,dS],aw=class extends X{constructor(e){super(e)}};aw.prototype.g=hS([0,y9,-4,S9]);var ow=class extends X{constructor(e){super(e)}},sw=mS(class extends X{constructor(e){super(e)}},[0,oS,[0,1,T9,aS,bC],S9]),cw=class extends X{constructor(e){super(e)}},lw=class extends X{constructor(e){super(e)}oa(){return l8(this)??o4()}},uw=class extends X{constructor(e){super(e)}},dw=[1,2],fw=mS(class extends X{constructor(e){super(e)}},[0,oS,[0,dw,sS,[0,x9],sS,[0,cS],T9,aS],S9]),pw=class extends X{constructor(e){super(e)}},mw=[0,aS,T9,y9,rS,-1],hw=class extends X{constructor(e){super(e)}},gw=[0,tS,-1],_w=class extends X{constructor(e){super(e)}},vw=[1,2,3,4,5],yw=class extends X{constructor(e){super(e)}g(){return l8(this)!=null}h(){return ax(this,2)!=null}},bw=class extends X{constructor(e){super(e)}g(){return y6(i8(this,2))??!1}},xw=[0,cS,aS,[0,T9,S9,-1],[0,w9,S9]],Sw=[0,xw,tS,[0,vw,sS,tC,sS,wS,sS,SS,sS,eC,sS,TS],dS],Cw=class extends X{constructor(e){super(e)}},ww=[0,Sw,y9,-1,T9],Tw=pS(502141897,Cw);rC[502141897]=ww;var Ew=mS(class extends X{constructor(e){super(e)}},[0,[0,dS,-1,b9,lS],iw]),eT=class extends X{constructor(e){super(e)}},tT=class extends X{constructor(e){super(e)}},nT=[0,Sw,y9,[0,Sw],tS],rT=[0,Sw,ww,nT,y9,[0,[0,xw]]],iT=pS(508968150,tT);rC[508968150]=rT,rC[508968149]=nT;var aT=class extends X{constructor(e){super(e)}},oT=pS(513916220,aT);rC[513916220]=[0,Sw,rT,T9];var sT=class extends X{constructor(e){super(e)}h(){return w8(this,pw,2)}g(){o8(this,2)}},cT=[0,Sw,mw];rC[478825465]=cT;var lT=class extends X{constructor(e){super(e)}},uT=class extends X{constructor(e){super(e)}},dT=class extends X{constructor(e){super(e)}},fT=class extends X{constructor(e){super(e)}},pT=class extends X{constructor(e){super(e)}},mT=[0,Sw,[0,Sw],cT,-1],hT=[0,Sw,y9,T9],gT=[0,Sw,y9],_T=[0,Sw,hT,gT,y9],vT=pS(479097054,pT);rC[479097054]=[0,Sw,_T,mT],rC[463370452]=mT,rC[464864288]=hT;var yT=pS(462713202,fT);rC[462713202]=_T,rC[474472470]=gT;var bT=class extends X{constructor(e){super(e)}},xT=class extends X{constructor(e){super(e)}},ST=class extends X{constructor(e){super(e)}},CT=class extends X{constructor(e){super(e)}},wT=[0,Sw,y9,-1,T9],TT=[0,Sw,y9,tS];CT.prototype.g=hS([0,Sw,gT,[0,Sw],ww,nT,wT,TT]);var ET=class extends X{constructor(e){super(e)}},eE=pS(456383383,ET);rC[456383383]=[0,Sw,mw];var tE=class extends X{constructor(e){super(e)}},nE=pS(476348187,tE);rC[476348187]=[0,Sw,gw];var rE=class extends X{constructor(e){super(e)}},iE=class extends X{constructor(e){super(e)}},aE=[0,dS,-1],oE=pS(458105876,class extends X{constructor(e){super(e)}g(){var e=this.u;let t=0|e[q],n=2&t;return e=function(e,t,n){var r=iE;let i=2&t,a=!1;if(n==null){if(i)return bb();n=[]}else if(n.constructor===pb){if(!(2&n.L)||i)return n;n=n.X()}else Array.isArray(n)?a=!!(2&n[q]):n=[];if(i){if(!n.length)return bb();a||(a=!0,E4(n))}else a&&(a=!1,n=h8(n));return a||(64&n[q]?n[q]&=-33:32&t&&w4(n,32)),s8(e,t,2,r=new pb(n,r,ob,void 0)),r}(e,t,a8(e,t,2)),!n&&iE&&(e.ra=!0),e}});rC[458105876]=[0,aE,u9,[!0,S9,[0,aS,-1,rS]]];var sE=class extends X{constructor(e){super(e)}},cE=pS(458105758,sE);rC[458105758]=[0,Sw,aS,aE];var lE=class extends X{constructor(e){super(e)}},uE=pS(443442058,lE);rC[443442058]=[0,Sw,aS,T9,y9,rS,-1,tS,y9],rC[514774813]=wT;var dE=class extends X{constructor(e){super(e)}},fE=pS(516587230,dE);function pE(e,t){return t=t?t.clone():new pw,e.displayNamesLocale===void 0?e.displayNamesLocale===void 0&&o8(t,1):o8(t,1,rb(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&o8(t,2):cx(t,2,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&o8(t,3):Y(t,3,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&o8(t,4):lx(t,4,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&o8(t,5):lx(t,5,e.categoryDenylist),t}function mE(e,t=-1,n=``){return{categories:e.map((e=>({index:ix(e,1)??0??-1,score:ox(e,2)??0,categoryName:ax(e,3)??``??``,displayName:ax(e,4)??``??``}))),headIndex:t,headName:n}}function hE(e){var t=d8(e,3,v6,u8()),n=d8(e,2,S6,u8()),r=d8(e,1,ib,u8()),i=d8(e,9,ib,u8());let a={categories:[],keypoints:[]};for(let e=0;e<t.length;e++)a.categories.push({score:t[e],index:n[e]??-1,categoryName:r[e]??``,displayName:i[e]??``});if((t=w8(e,wC,4)?.h())&&(a.boundingBox={originX:ix(t,1)??0,originY:ix(t,2)??0,width:ix(t,3)??0,height:ix(t,4)??0,angle:0}),w8(e,wC,4)?.g().length)for(let t of w8(e,wC,4).g())a.keypoints.push({x:c8(t,1)??0,y:c8(t,2)??0,score:c8(t,4)??0,label:ax(t,3)??``});return a}function gE(e){let t=[];for(let n of E8(e,tw,1))t.push({x:ox(n,1)??0,y:ox(n,2)??0,z:ox(n,3)??0,visibility:ox(n,4)??0});return t}function _E(e){let t=[];for(let n of E8(e,EC,1))t.push({x:ox(n,1)??0,y:ox(n,2)??0,z:ox(n,3)??0,visibility:ox(n,4)??0});return t}function vE(e){return Array.from(e,(e=>e>127?e-256:e))}function yE(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,r=0,i=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a],r+=e[a]*e[a],i+=t[a]*t[a];if(r<=0||i<=0)throw Error(`Cannot compute cosine similarity on embedding with 0 norm.`);return n/Math.sqrt(r*i)}var bE;rC[516587230]=[0,Sw,wT,TT,y9],rC[518928384]=TT;var xE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function SE(){if(bE===void 0)try{await WebAssembly.instantiate(xE),bE=!0}catch{bE=!1}return bE}async function CE(e,t=xS``){let n=await SE()?`wasm_internal`:`wasm_nosimd_internal`;return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var wE=class{};function TE(){var e=navigator;return typeof OffscreenCanvas<`u`&&(!function(e=navigator){return(e=e.userAgent).includes(`Safari`)&&!e.includes(`Chrome`)}(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function EE(e){if(typeof importScripts!=`function`){let t=document.createElement(`script`);return t.src=e.toString(),t.crossOrigin=`anonymous`,new Promise(((e,n)=>{t.addEventListener(`load`,(()=>{e()}),!1),t.addEventListener(`error`,(e=>{n(e)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function eD(e){return e.videoWidth===void 0?e.naturalWidth===void 0?e.displayWidth===void 0?[e.width,e.height]:[e.displayWidth,e.displayHeight]:[e.naturalWidth,e.naturalHeight]:[e.videoWidth,e.videoHeight]}function Z(e,t,n){e.m||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function tD(e,t,n){if(!e.i.canvas)throw Error(`No OpenGL canvas configured.`);if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext(`webgl2`)||e.i.canvas.getContext(`webgl`)))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[r,i]=eD(t);return!e.l||r===e.i.canvas.width&&i===e.i.canvas.height||(e.i.canvas.width=r,e.i.canvas.height=i),[r,i]}function nD(e,t,n){e.m||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`);let r=new Uint32Array(t.length);for(let n=0;n<t.length;n++)r[n]=e.i.stringToNewUTF8(t[n]);t=e.i._malloc(4*r.length),e.i.HEAPU32.set(r,t>>2),n(t);for(let t of r)e.i._free(t);e.i._free(t)}function rD(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function iD(e,t,n){let r=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(e,t,i)=>{t?(n(r,i),r=[]):r.push(e)}}wE.forVisionTasks=function(e){return CE(`vision`,e)},wE.forTextTasks=function(e){return CE(`text`,e)},wE.forGenAiExperimentalTasks=function(e){return CE(`genai_experimental`,e)},wE.forGenAiTasks=function(e){return CE(`genai`,e)},wE.forAudioTasks=function(e){return CE(`audio`,e)},wE.isSimdSupported=function(){return SE()};async function aD(e,t,n,r){return await(e=await(async(e,t,n,r,i)=>{if(t&&await EE(t),!self.ModuleFactory||n&&(await EE(n),!self.ModuleFactory))throw Error(`ModuleFactory not set.`);return self.Module&&i&&((t=self.Module).locateFile=i.locateFile,i.mainScriptUrlOrBlob&&(t.mainScriptUrlOrBlob=i.mainScriptUrlOrBlob)),i=await self.ModuleFactory(self.Module||i),self.ModuleFactory=self.Module=void 0,new e(i,r)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:e=>e.endsWith(`.wasm`)?n.wasmBinaryPath.toString():n.assetBinaryPath&&e.endsWith(`.data`)?n.assetBinaryPath.toString():e})).o(r),e}function oD(e,t){let n=w8(e.baseOptions,yw,1)||new yw;typeof t==`string`?(o8(n,2,rb(t)),o8(n,1)):t instanceof Uint8Array&&(o8(n,1,l3(t,!1)),o8(n,2)),J(e.baseOptions,0,1,n)}function sD(e){try{let t=e.G.length;if(t===1)throw Error(e.G[0].message);if(t>1)throw Error(`Encountered multiple errors: `+e.G.map((e=>e.message)).join(`, `))}finally{e.G=[]}}function Q(e,t){e.B=Math.max(e.B,t)}function cD(e,t){e.A=new cC,aC(e.A,`PassThroughCalculator`),oC(e.A,`free_memory`),sC(e.A,`free_memory_unused_out`),pC(t,`free_memory`),fC(t,e.A)}function lD(e,t){oC(e.A,t),sC(e.A,t+`_unused_out`)}function uD(e){e.g.addBoolToStream(!0,`free_memory`,e.B)}var dD=class{constructor(e){this.g=e,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let t=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error(`Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer`);if(!(w8(this.baseOptions,yw,1)?.g()||w8(this.baseOptions,yw,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error(`Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set`);if(function(e,t){let n=w8(e.baseOptions,_w,3);if(!n){var r=n=new _w,i=new ES;ex(r,4,vw,i)}`delegate`in t&&(t.delegate===`GPU`?(t=n,r=new CS,ex(t,2,vw,r)):(t=n,r=new ES,ex(t,4,vw,r))),J(e.baseOptions,0,3,n)}(this,t),t.modelAssetPath)return fetch(t.modelAssetPath.toString()).then((e=>{if(e.ok)return e.arrayBuffer();throw Error(`Failed to fetch model: ${t.modelAssetPath} (${e.status})`)})).then((e=>{try{this.g.i.FS_unlink(`/model.dat`)}catch{}this.g.i.FS_createDataFile(`/`,`model.dat`,new Uint8Array(e),!0,!1,!1),oD(this,`/model.dat`),this.m(),this.I()}));if(t.modelAssetBuffer instanceof Uint8Array)oD(this,t.modelAssetBuffer);else if(t.modelAssetBuffer)return async function(e){let t=[];for(var n=0;;){let{done:r,value:i}=await e.read();if(r)break;t.push(i),n+=i.length}if(t.length===0)return new Uint8Array;if(t.length===1)return t[0];e=new Uint8Array(n),n=0;for(let r of t)e.set(r,n),n+=r.length;return e}(t.modelAssetBuffer).then((e=>{oD(this,e),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let e;if(this.g.da((t=>{e=_C(t)})),!e)throw Error(`Failed to retrieve CalculatorGraphConfig`);return e}setGraph(e,t){this.g.attachErrorListener(((e,t)=>{this.G.push(Error(t))})),this.g.La(),this.g.setGraph(e,t),this.A=void 0,sD(this)}finishProcessing(){this.g.finishProcessing(),sD(this)}close(){this.A=void 0,this.g.closeGraph()}};function fD(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}dD.prototype.close=dD.prototype.close,function(e,t){e=e.split(`.`);var n,r=wy;for((e[0]in r)||r.execScript===void 0||r.execScript(`var `+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?r=r[n]&&r[n]!==Object.prototype[n]?r[n]:r[n]={}:r[n]=t}(`TaskRunner`,dD);var pD=class{constructor(e,t,n,r){this.g=e,this.h=t,this.m=n,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function mD(e,t,n){let r=e.g;if(n=fD(r.createShader(n),`Failed to create WebGL shader`),r.shaderSource(n,t),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${r.getShaderInfoLog(n)}`);return r.attachShader(e.h,n),n}function hD(e,t){let n=e.g,r=fD(n.createVertexArray(),`Failed to create vertex array`);n.bindVertexArray(r);let i=fD(n.createBuffer(),`Failed to create buffer`);n.bindBuffer(n.ARRAY_BUFFER,i),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let a=fD(n.createBuffer(),`Failed to create buffer`);return n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(e.I),n.vertexAttribPointer(e.I,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new pD(n,r,i,a)}function gD(e,t){if(e.g){if(t!==e.g)throw Error(`Cannot change GL context once initialized`)}else e.g=t}function _D(e,t,n,r){return gD(e,t),e.h||(e.m(),e.C()),n?(e.s||(e.s=hD(e,!0)),n=e.s):(e.v||(e.v=hD(e,!1)),n=e.v),t.useProgram(e.h),n.bind(),e.l(),e=r(),n.g.bindVertexArray(null),e}function vD(e,t,n){return gD(e,t),e=fD(t.createTexture(),`Failed to create texture`),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function yD(e,t,n){gD(e,t),e.A||(e.A=fD(t.createFramebuffer(),`Failed to create framebuffe.`)),t.bindFramebuffer(t.FRAMEBUFFER,e.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function bD(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var xD=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=fD(e.createProgram(),`Failed to create WebGL program`),this.aa=mD(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.Z=mD(this,this.G(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,`aVertex`),this.I=e.getAttribLocation(this.h,`aTex`)}C(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.aa),e.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}},SD=class extends xD{G(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}C(){let e=this.g;e.activeTexture(e.TEXTURE1),this.B=vD(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=vD(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.K=fD(e.getUniformLocation(this.h,`backgroundTexture`),`Uniform location`),this.T=fD(e.getUniformLocation(this.h,`colorMappingTexture`),`Uniform location`),this.J=fD(e.getUniformLocation(this.h,`maskTexture`),`Uniform location`)}l(){super.l();let e=this.g;e.uniform1i(this.J,0),e.uniform1i(this.K,1),e.uniform1i(this.T,2)}close(){this.B&&this.g.deleteTexture(this.B),this.j&&this.g.deleteTexture(this.j),super.close()}},CD=class extends xD{G(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}C(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=vD(this,e),e.activeTexture(e.TEXTURE2),this.B=vD(this,e)}m(){super.m();let e=this.g;this.J=fD(e.getUniformLocation(this.h,`defaultTexture`),`Uniform location`),this.K=fD(e.getUniformLocation(this.h,`overlayTexture`),`Uniform location`),this.H=fD(e.getUniformLocation(this.h,`maskTexture`),`Uniform location`)}l(){super.l();let e=this.g;e.uniform1i(this.H,0),e.uniform1i(this.J,1),e.uniform1i(this.K,2)}close(){this.j&&this.g.deleteTexture(this.j),this.B&&this.g.deleteTexture(this.B),super.close()}};function wD(e,t){switch(t){case 0:return e.g.find((e=>e instanceof Uint8Array));case 1:return e.g.find((e=>e instanceof Float32Array));case 2:return e.g.find((e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function TD(e){var t=wD(e,1);if(!t){if(t=wD(e,0))t=new Float32Array(t).map((e=>e/255));else{t=new Float32Array(e.width*e.height);let r=eO(e);var n=nO(e);if(yD(n,r,ED(e)),`iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod`.split(`;`).includes(navigator.platform)||navigator.userAgent.includes(`Mac`)&&`document`in self&&`ontouchend`in self.document){n=new Float32Array(e.width*e.height*4),r.readPixels(0,0,e.width,e.height,r.RGBA,r.FLOAT,n);for(let e=0,r=0;e<t.length;++e,r+=4)t[e]=n[r]}else r.readPixels(0,0,e.width,e.height,r.RED,r.FLOAT,t)}e.g.push(t)}return t}function ED(e){let t=wD(e,2);if(!t){let n=eO(e);t=rO(e);let r=TD(e),i=tO(e);n.texImage2D(n.TEXTURE_2D,0,i,e.width,e.height,0,n.RED,n.FLOAT,r),iO(e)}return t}function eO(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.h||(e.h=fD(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`)),e.h}function tO(e){if(e=eO(e),!aO){if(e.getExtension(`EXT_color_buffer_float`)&&e.getExtension(`OES_texture_float_linear`)&&e.getExtension(`EXT_float_blend`))aO=e.R32F;else{if(!e.getExtension(`EXT_color_buffer_half_float`))throw Error(`GPU does not fully support 4-channel float32 or float16 formats`);aO=e.R16F}}return aO}function nO(e){return e.l||(e.l=new xD),e.l}function rO(e){let t=eO(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=wD(e,2);return n||(n=vD(nO(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function iO(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var aO,oO=class{constructor(e,t,n,r,i,a,o){this.g=e,this.m=t,this.j=n,this.canvas=r,this.l=i,this.width=a,this.height=o,this.j&&--sO===0&&console.error(`You seem to be creating MPMask instances without invoking .close(). This leaks resources.`)}Fa(){return!!wD(this,0)}ja(){return!!wD(this,1)}P(){return!!wD(this,2)}ia(){return(t=wD(e=this,0))||(t=TD(e),t=new Uint8Array(t.map((e=>255*e))),e.g.push(t)),t;var e,t}ha(){return TD(this)}M(){return ED(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let e=eO(this),t=nO(this);e.activeTexture(e.TEXTURE1),n=vD(t,e,this.m?e.LINEAR:e.NEAREST),e.bindTexture(e.TEXTURE_2D,n);let r=tO(this);e.texImage2D(e.TEXTURE_2D,0,r,this.width,this.height,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),yD(t,e,n),_D(t,e,!1,(()=>{rO(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),iO(this)})),bD(t),iO(this)}}e.push(n)}return new oO(e,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&eO(this).deleteTexture(wD(this,2)),sO=-1}};oO.prototype.close=oO.prototype.close,oO.prototype.clone=oO.prototype.clone,oO.prototype.getAsWebGLTexture=oO.prototype.M,oO.prototype.getAsFloat32Array=oO.prototype.ha,oO.prototype.getAsUint8Array=oO.prototype.ia,oO.prototype.hasWebGLTexture=oO.prototype.P,oO.prototype.hasFloat32Array=oO.prototype.ja,oO.prototype.hasUint8Array=oO.prototype.Fa;var sO=250,cO={color:`white`,lineWidth:4,radius:6};function lO(e){return{...cO,fillColor:(e=e||{}).color,...e}}function uO(e,t){return e instanceof Function?e(t):e}function dO(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function fO(e){if(!e.l)throw Error(`CPU rendering requested but CanvasRenderingContext2D not provided.`);return e.l}function pO(e){if(!e.j)throw Error(`GPU rendering requested but WebGL2RenderingContext not provided.`);return e.j}function mO(e,t,n){if(t.P())n(t.M());else{let r=t.ja()?t.ha():t.ia();e.m=e.m??new xD;let i=pO(e);n((e=new oO([r],t.m,!1,i.canvas,e.m,t.width,t.height)).M()),e.close()}}function hO(e,t,n,r){var i=e;let a=(i.g||(i.g=new SD),i.g),o=pO(e),s=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;_D(a,o,!0,(()=>{(function(e,t,n,r){let i=e.g;if(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.B),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n),e.H&&function(e,t){if(e!==t)return!1;e=e.entries(),t=t.entries();for(let[r,i]of e){e=r;let a=i;var n=t.next();if(n.done)return!1;let[o,s]=n.value;if(n=s,e!==o||a[0]!==n[0]||a[1]!==n[1]||a[2]!==n[2]||a[3]!==n[3])return!1}return!!t.next().done}(e.H,r))i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.j);else{e.H=r;let t=Array(1024).fill(0);r.forEach(((e,n)=>{if(e.length!==4)throw Error(`Color at index ${n} is not a four-channel value.`);t[4*n]=e[0],t[4*n+1]=e[1],t[4*n+2]=e[2],t[4*n+3]=e[3]})),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.j),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,256,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(t))}})(a,t,s,r),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.drawArrays(o.TRIANGLE_FAN,0,4);let e=a.g;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)}))}function gO(e,t,n,r){var i;let a=pO(e),o=((i=e).h||(i.h=new CD),i.h),s=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,c=Array.isArray(r)?new ImageData(new Uint8ClampedArray(r),1,1):r;_D(o,a,!0,(()=>{var e=o.g;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,o.j),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,o.B),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLE_FAN,0,4),a.bindTexture(a.TEXTURE_2D,null),(e=o.g).activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)}))}var _O=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=fO(this);t=lO(t),n.save();var r=n.canvas,i=0;for(let a of e)n.fillStyle=uO(t.fillColor,{index:i,from:a}),n.strokeStyle=uO(t.color,{index:i,from:a}),n.lineWidth=uO(t.lineWidth,{index:i,from:a}),(e=new Path2D).arc(a.x*r.width,a.y*r.height,uO(t.radius,{index:i,from:a}),0,2*Math.PI),n.fill(e),n.stroke(e),++i;n.restore()}}xa(e,t,n){if(e&&t){var r=fO(this);n=lO(n),r.save();var i=r.canvas,a=0;for(let o of t){r.beginPath(),t=e[o.start];let s=e[o.end];t&&s&&(r.strokeStyle=uO(n.color,{index:a,from:t,to:s}),r.lineWidth=uO(n.lineWidth,{index:a,from:t,to:s}),r.moveTo(t.x*i.width,t.y*i.height),r.lineTo(s.x*i.width,s.y*i.height)),++a,r.stroke()}r.restore()}}ua(e,t){let n=fO(this);t=lO(t),n.save(),n.beginPath(),n.lineWidth=uO(t.lineWidth,{}),n.strokeStyle=uO(t.color,{}),n.fillStyle=uO(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?function(e,t,n,r){let i=pO(e);mO(e,t,(t=>{hO(e,t,n,r),(t=fO(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)}))}(this,e,n,t):hO(this,e.M(),n,t)}wa(e,t,n){this.l?function(e,t,n,r){let i=pO(e);mO(e,t,(t=>{gO(e,t,n,r),(t=fO(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)}))}(this,e,t,n):gO(this,e.M(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function vO(e,t){switch(t){case 0:return e.g.find((e=>e instanceof ImageData));case 1:return e.g.find((e=>typeof ImageBitmap<`u`&&e instanceof ImageBitmap));case 2:return e.g.find((e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function yO(e){var t=vO(e,0);if(!t){t=xO(e);let n=SO(e),r=new Uint8Array(e.width*e.height*4);yD(n,t,bO(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,r),bD(n),t=new ImageData(new Uint8ClampedArray(r.buffer),e.width,e.height),e.g.push(t)}return t}function bO(e){let t=vO(e,2);if(!t){let n=xO(e);t=CO(e);let r=vO(e,1)||yO(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),wO(e)}return t}function xO(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.h||(e.h=fD(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`)),e.h}function SO(e){return e.l||(e.l=new xD),e.l}function CO(e){let t=xO(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=vO(e,2);return n||(n=vD(SO(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function wO(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function TO(e){let t=xO(e);return _D(SO(e),t,!0,(()=>function(e,t){let n=e.canvas;if(n.width===e.width&&n.height===e.height)return t();let r=n.width,i=n.height;return n.width=e.width,n.height=e.height,e=t(),n.width=r,n.height=i,e}(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error(`Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas`);return e.canvas.transferToImageBitmap()}))))}_O.prototype.close=_O.prototype.close,_O.prototype.drawConfidenceMask=_O.prototype.wa,_O.prototype.drawCategoryMask=_O.prototype.va,_O.prototype.drawBoundingBox=_O.prototype.ua,_O.prototype.drawConnectors=_O.prototype.xa,_O.prototype.drawLandmarks=_O.prototype.ya,_O.lerp=function(e,t,n,r,i){return dO(r*(1-(e-t)/(n-t))+i*(1-(n-e)/(n-t)),r,i)},_O.clamp=dO;var EO=class{constructor(e,t,n,r,i,a,o){this.g=e,this.j=t,this.m=n,this.canvas=r,this.l=i,this.width=a,this.height=o,(this.j||this.m)&&--ek===0&&console.error(`You seem to be creating MPImage instances without invoking .close(). This leaks resources.`)}Ea(){return!!vO(this,0)}ka(){return!!vO(this,1)}P(){return!!vO(this,2)}Ca(){return yO(this)}Ba(){var e=vO(this,1);return e||(bO(this),CO(this),e=TO(this),wO(this),this.g.push(e),this.j=!0),e}M(){return bO(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let e=xO(this),t=SO(this);e.activeTexture(e.TEXTURE1),n=vD(t,e),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this.width,this.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),yD(t,e,n),_D(t,e,!1,(()=>{CO(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),wO(this)})),bD(t),wO(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);bO(this),CO(this),n=TO(this),wO(this)}e.push(n)}return new EO(e,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&vO(this,1).close(),this.m&&xO(this).deleteTexture(vO(this,2)),ek=-1}};EO.prototype.close=EO.prototype.close,EO.prototype.clone=EO.prototype.clone,EO.prototype.getAsWebGLTexture=EO.prototype.M,EO.prototype.getAsImageBitmap=EO.prototype.Ba,EO.prototype.getAsImageData=EO.prototype.Ca,EO.prototype.hasWebGLTexture=EO.prototype.P,EO.prototype.hasImageBitmap=EO.prototype.ka,EO.prototype.hasImageData=EO.prototype.Ea;var ek=250;function tk(...e){return e.map((([e,t])=>({start:e,end:t})))}var nk=function(e){return class extends e{La(){this.i._registerModelResourcesGraphService()}}}((rk=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream==`function`,t===void 0?TE()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn(`OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas.`),this.i.canvas=document.createElement(`canvas`)):this.i.canvas=t}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(`.pbtxt`)||e.endsWith(`.textproto`)),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,r=this.i._malloc(n);this.i.HEAPU8.set(e,r),t?this.i._changeBinaryGraph(n,r):this.i._changeTextGraph(n,r),this.i._free(r)}configureAudio(e,t,n,r,i){this.i._configureAudio||console.warn(`Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?`),Z(this,r||`input_audio`,(r=>{Z(this,i=i||`audio_header`,(i=>{this.i._configureAudio(r,i,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}da(e){rD(this,`__graph_config__`,(t=>{e(t)})),Z(this,`__graph_config__`,(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,r,i){let a=4*e.length;this.h!==a&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(a),this.h=a),this.i.HEAPF32.set(e,this.g/4),Z(this,r,(e=>{this.i._addAudioToInputStream(this.g,t,n,e,i)}))}addGpuBufferToStream(e,t,n){Z(this,t,(t=>{let[r,i]=tD(this,e,t);this.i._addBoundTextureToStream(t,r,i,n)}))}addBoolToStream(e,t,n){Z(this,t,(t=>{this.i._addBoolToInputStream(e,t,n)}))}addDoubleToStream(e,t,n){Z(this,t,(t=>{this.i._addDoubleToInputStream(e,t,n)}))}addFloatToStream(e,t,n){Z(this,t,(t=>{this.i._addFloatToInputStream(e,t,n)}))}addIntToStream(e,t,n){Z(this,t,(t=>{this.i._addIntToInputStream(e,t,n)}))}addUintToStream(e,t,n){Z(this,t,(t=>{this.i._addUintToInputStream(e,t,n)}))}addStringToStream(e,t,n){Z(this,t,(t=>{Z(this,e,(e=>{this.i._addStringToInputStream(e,t,n)}))}))}addStringRecordToStream(e,t,n){Z(this,t,(t=>{nD(this,Object.keys(e),(r=>{nD(this,Object.values(e),(i=>{this.i._addFlatHashMapToInputStream(r,i,Object.keys(e).length,t,n)}))}))}))}addProtoToStream(e,t,n,r){Z(this,n,(n=>{Z(this,t,(t=>{let i=this.i._malloc(e.length);this.i.HEAPU8.set(e,i),this.i._addProtoToInputStream(i,e.length,t,n,r),this.i._free(i)}))}))}addEmptyPacketToStream(e,t){Z(this,e,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateBoolVector(e.length);if(!r)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.i._addBoolVectorEntry(r,t);this.i._addBoolVectorToInputStream(r,t,n)}))}addDoubleVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateDoubleVector(e.length);if(!r)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.i._addDoubleVectorEntry(r,t);this.i._addDoubleVectorToInputStream(r,t,n)}))}addFloatVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateFloatVector(e.length);if(!r)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.i._addFloatVectorEntry(r,t);this.i._addFloatVectorToInputStream(r,t,n)}))}addIntVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateIntVector(e.length);if(!r)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.i._addIntVectorEntry(r,t);this.i._addIntVectorToInputStream(r,t,n)}))}addUintVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateUintVector(e.length);if(!r)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.i._addUintVectorEntry(r,t);this.i._addUintVectorToInputStream(r,t,n)}))}addStringVectorToStream(e,t,n){Z(this,t,(t=>{let r=this.i._allocateStringVector(e.length);if(!r)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)Z(this,t,(e=>{this.i._addStringVectorEntry(r,e)}));this.i._addStringVectorToInputStream(r,t,n)}))}addBoolToInputSidePacket(e,t){Z(this,t,(t=>{this.i._addBoolToInputSidePacket(e,t)}))}addDoubleToInputSidePacket(e,t){Z(this,t,(t=>{this.i._addDoubleToInputSidePacket(e,t)}))}addFloatToInputSidePacket(e,t){Z(this,t,(t=>{this.i._addFloatToInputSidePacket(e,t)}))}addIntToInputSidePacket(e,t){Z(this,t,(t=>{this.i._addIntToInputSidePacket(e,t)}))}addUintToInputSidePacket(e,t){Z(this,t,(t=>{this.i._addUintToInputSidePacket(e,t)}))}addStringToInputSidePacket(e,t){Z(this,t,(t=>{Z(this,e,(e=>{this.i._addStringToInputSidePacket(e,t)}))}))}addProtoToInputSidePacket(e,t,n){Z(this,n,(n=>{Z(this,t,(t=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,t,n),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateBoolVector(e.length);if(!n)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.i._addBoolVectorEntry(n,t);this.i._addBoolVectorToInputSidePacket(n,t)}))}addDoubleVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateDoubleVector(e.length);if(!n)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.i._addDoubleVectorEntry(n,t);this.i._addDoubleVectorToInputSidePacket(n,t)}))}addFloatVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateFloatVector(e.length);if(!n)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.i._addFloatVectorEntry(n,t);this.i._addFloatVectorToInputSidePacket(n,t)}))}addIntVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateIntVector(e.length);if(!n)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.i._addIntVectorEntry(n,t);this.i._addIntVectorToInputSidePacket(n,t)}))}addUintVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateUintVector(e.length);if(!n)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.i._addUintVectorEntry(n,t);this.i._addUintVectorToInputSidePacket(n,t)}))}addStringVectorToInputSidePacket(e,t){Z(this,t,(t=>{let n=this.i._allocateStringVector(e.length);if(!n)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)Z(this,t,(e=>{this.i._addStringVectorEntry(n,e)}));this.i._addStringVectorToInputSidePacket(n,t)}))}attachBoolListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(e,t){rD(this,e,t),Z(this,e,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(e,t){iD(this,e,t),Z(this,e,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(e,t,n){rD(this,e,t),Z(this,e,(e=>{this.i._attachProtoListener(e,n||!1)}))}attachProtoVectorListener(e,t,n){iD(this,e,t),Z(this,e,(e=>{this.i._attachProtoVectorListener(e,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn(`Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?`),rD(this,e,((e,n)=>{e=new Float32Array(e.buffer,e.byteOffset,e.length/4),t(e,n)})),Z(this,e,(e=>{this.i._attachAudioListener(e,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends rk{get ea(){return this.i}qa(e,t,n){Z(this,t,(t=>{let[r,i]=tD(this,e,t);this.ea._addBoundTextureAsImageToStream(t,r,i,n)}))}U(e,t){rD(this,e,t),Z(this,e,(e=>{this.ea._attachImageListener(e)}))}ca(e,t){iD(this,e,t),Z(this,e,(e=>{this.ea._attachImageVectorListener(e)}))}})),rk,ik=class extends nk{};async function ak(e,t,n){return async function(e,t,n,r){return aD(e,t,n,r)}(e,n.canvas??(TE()?void 0:document.createElement(`canvas`)),t,n)}function ok(e,t,n,r){if(e.T){let a=new aw;if(n?.regionOfInterest){if(!e.pa)throw Error(`This task doesn't support region-of-interest.`);var i=n.regionOfInterest;if(i.left>=i.right||i.top>=i.bottom)throw Error(`Expected RectF with left < right and top < bottom.`);if(i.left<0||i.top<0||i.right>1||i.bottom>1)throw Error(`Expected RectF values to be in [0,1].`);Y(a,1,(i.left+i.right)/2),Y(a,2,(i.top+i.bottom)/2),Y(a,4,i.right-i.left),Y(a,3,i.bottom-i.top)}else Y(a,1,.5),Y(a,2,.5),Y(a,4,1),Y(a,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error(`Expected rotation to be a multiple of 90°.`);if(Y(a,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[e,r]=eD(t);n=ox(a,3)*r/e,i=ox(a,4)*e/r,Y(a,4,n),Y(a,3,i)}}e.g.addProtoToStream(a.g(),`mediapipe.NormalizedRect`,e.T,r)}e.g.qa(t,e.aa,r??performance.now()),e.finishProcessing()}function sk(e,t,n){if(e.baseOptions?.g())throw Error(`Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.`);ok(e,t,n,e.B+1)}function ck(e,t,n,r){if(!e.baseOptions?.g())throw Error(`Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.`);ok(e,t,n,r)}function lk(e,t,n,r){var i=t.data;let a=t.width,o=a*(t=t.height);if((i instanceof Uint8Array||i instanceof Float32Array)&&i.length!==o)throw Error(`Unsupported channel count: `+i.length/o);return e=new oO([i],n,!1,e.g.i.canvas,e.O,a,t),r?e.clone():e}var uk=class extends dD{constructor(e,t,n,r){super(e),this.g=e,this.aa=t,this.T=n,this.pa=r,this.O=new xD}l(e,t=!0){if(`runningMode`in e&&sx(this.baseOptions,2,!!e.runningMode&&e.runningMode!==`IMAGE`),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error(`You must create a new task to reset the canvas.`);return super.l(e,t)}close(){this.O.close(),super.close()}};uk.prototype.close=uk.prototype.close;var dk=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect_in`,!1),this.j={detections:[]},J(e=this.h=new Cw,0,1,t=new bw),Y(this.h,2,.5),Y(this.h,3,.3)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return`minDetectionConfidence`in e&&Y(this.h,2,e.minDetectionConfidence??.5),`minSuppressionThreshold`in e&&Y(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}D(e,t){return this.j={detections:[]},sk(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},ck(this,e,n,t),this.j}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect_in`),mC(e,`detections`);let t=new nC;l5(t,Tw,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.face_detector.FaceDetectorGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect_in`),sC(n,`DETECTIONS:detections`),n.o(t),fC(e,n),this.g.attachProtoVectorListener(`detections`,((e,t)=>{for(let t of e)e=TC(t),this.j.detections.push(hE(e));Q(this,t)})),this.g.attachEmptyPacketListener(`detections`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};dk.prototype.detectForVideo=dk.prototype.F,dk.prototype.detect=dk.prototype.D,dk.prototype.setOptions=dk.prototype.o,dk.createFromModelPath=async function(e,t){return ak(dk,e,{baseOptions:{modelAssetPath:t}})},dk.createFromModelBuffer=function(e,t){return ak(dk,e,{baseOptions:{modelAssetBuffer:t}})},dk.createFromOptions=function(e,t){return ak(dk,e,t)};var fk=tk([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),pk=tk([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),mk=tk([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),hk=tk([474,475],[475,476],[476,477],[477,474]),gk=tk([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),_k=tk([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),vk=tk([469,470],[470,471],[471,472],[472,469]),yk=tk([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),bk=[...fk,...pk,...mk,...gk,..._k,...yk],xk=tk([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Sk(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ck=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,J(e=this.h=new tT,0,1,t=new bw),this.v=new eT,J(this.h,0,3,this.v),this.s=new Cw,J(this.h,0,2,this.s),cx(this.s,4,1),Y(this.s,2,.5),Y(this.v,2,.5),Y(this.h,4,.5)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return`numFaces`in e&&cx(this.s,4,e.numFaces??1),`minFaceDetectionConfidence`in e&&Y(this.s,2,e.minFaceDetectionConfidence??.5),`minTrackingConfidence`in e&&Y(this.h,4,e.minTrackingConfidence??.5),`minFacePresenceConfidence`in e&&Y(this.v,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`outputFacialTransformationMatrixes`in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}D(e,t){return Sk(this),sk(this,e,t),this.j}F(e,t,n){return Sk(this),ck(this,e,n,t),this.j}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`face_landmarks`);let t=new nC;l5(t,iT,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`NORM_LANDMARKS:face_landmarks`),n.o(t),fC(e,n),this.g.attachProtoVectorListener(`face_landmarks`,((e,t)=>{for(let t of e)e=nw(t),this.j.faceLandmarks.push(gE(e));Q(this,t)})),this.g.attachEmptyPacketListener(`face_landmarks`,(e=>{Q(this,e)})),this.outputFaceBlendshapes&&(mC(e,`blendshapes`),sC(n,`BLENDSHAPES:blendshapes`),this.g.attachProtoVectorListener(`blendshapes`,((e,t)=>{if(this.outputFaceBlendshapes)for(let t of e)e=xC(t),this.j.faceBlendshapes.push(mE(e.g()??[]));Q(this,t)})),this.g.attachEmptyPacketListener(`blendshapes`,(e=>{Q(this,e)}))),this.outputFacialTransformationMatrixes&&(mC(e,`face_geometry`),sC(n,`FACE_GEOMETRY:face_geometry`),this.g.attachProtoVectorListener(`face_geometry`,((e,t)=>{if(this.outputFacialTransformationMatrixes)for(let t of e)(e=w8(Ew(t),rw,2))&&this.j.facialTransformationMatrixes.push({rows:ix(e,1)??0??0,columns:ix(e,2)??0??0,data:d8(e,3,v6,u8()).slice()??[]});Q(this,t)})),this.g.attachEmptyPacketListener(`face_geometry`,(e=>{Q(this,e)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ck.prototype.detectForVideo=Ck.prototype.F,Ck.prototype.detect=Ck.prototype.D,Ck.prototype.setOptions=Ck.prototype.o,Ck.createFromModelPath=function(e,t){return ak(Ck,e,{baseOptions:{modelAssetPath:t}})},Ck.createFromModelBuffer=function(e,t){return ak(Ck,e,{baseOptions:{modelAssetBuffer:t}})},Ck.createFromOptions=function(e,t){return ak(Ck,e,t)},Ck.FACE_LANDMARKS_LIPS=fk,Ck.FACE_LANDMARKS_LEFT_EYE=pk,Ck.FACE_LANDMARKS_LEFT_EYEBROW=mk,Ck.FACE_LANDMARKS_LEFT_IRIS=hk,Ck.FACE_LANDMARKS_RIGHT_EYE=gk,Ck.FACE_LANDMARKS_RIGHT_EYEBROW=_k,Ck.FACE_LANDMARKS_RIGHT_IRIS=vk,Ck.FACE_LANDMARKS_FACE_OVAL=yk,Ck.FACE_LANDMARKS_CONTOURS=bk,Ck.FACE_LANDMARKS_TESSELATION=xk;var wk=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!0),J(e=this.j=new aT,0,1,t=new bw)}get baseOptions(){return w8(this.j,bw,1)}set baseOptions(e){J(this.j,0,1,e)}o(e){return super.l(e)}Oa(e,t,n){let r=typeof t==`function`?{}:t;if(this.h=typeof t==`function`?t:n,sk(this,e,r??{}),!this.h)return this.s}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`stylized_image`);let t=new nC;l5(t,oT,this.j);let n=new cC;aC(n,`mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`STYLIZED_IMAGE:stylized_image`),n.o(t),fC(e,n),this.g.U(`stylized_image`,((e,t)=>{var n=!this.h,r=e.data,i=e.width;let a=i*(e=e.height);if(r instanceof Uint8Array){if(r.length===3*a){let t=new Uint8ClampedArray(4*a);for(let e=0;e<a;++e)t[4*e]=r[3*e],t[4*e+1]=r[3*e+1],t[4*e+2]=r[3*e+2],t[4*e+3]=255;r=new ImageData(t,i,e)}else{if(r.length!==4*a)throw Error(`Unsupported channel count: `+r.length/a);r=new ImageData(new Uint8ClampedArray(r.buffer,r.byteOffset,r.length),i,e)}}else if(!(r instanceof WebGLTexture))throw Error(`Unsupported format: ${r.constructor.name}`);i=new EO([r],!1,!1,this.g.i.canvas,this.O,i,e),this.s=n=n?i.clone():i,this.h&&this.h(n),Q(this,t)})),this.g.attachEmptyPacketListener(`stylized_image`,(e=>{this.s=null,this.h&&this.h(null),Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wk.prototype.stylize=wk.prototype.Oa,wk.prototype.setOptions=wk.prototype.o,wk.createFromModelPath=function(e,t){return ak(wk,e,{baseOptions:{modelAssetPath:t}})},wk.createFromModelBuffer=function(e,t){return ak(wk,e,{baseOptions:{modelAssetBuffer:t}})},wk.createFromOptions=function(e,t){return ak(wk,e,t)};var Tk=tk([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Ek(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function eA(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function tA(e,t=!0){let n=[];for(let i of e){var r=xC(i);e=[];for(let n of r.g())r=t&&ix(n,1)!=null?ix(n,1)??0:-1,e.push({score:ox(n,2)??0,index:r,categoryName:ax(n,3)??``??``,displayName:ax(n,4)??``??``});n.push(e)}return n}var nA=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],J(e=this.j=new pT,0,1,t=new bw),this.s=new fT,J(this.j,0,2,this.s),this.C=new dT,J(this.s,0,3,this.C),this.v=new uT,J(this.s,0,2,this.v),this.h=new lT,J(this.j,0,3,this.h),Y(this.v,2,.5),Y(this.s,4,.5),Y(this.C,2,.5)}get baseOptions(){return w8(this.j,bw,1)}set baseOptions(e){J(this.j,0,1,e)}o(e){if(cx(this.v,3,e.numHands??1),`minHandDetectionConfidence`in e&&Y(this.v,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&Y(this.s,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&Y(this.C,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new sT,n=t,r=pE(e.cannedGesturesClassifierOptions,w8(this.h,sT,3)?.h());J(n,0,2,r),J(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&w8(this.h,sT,3)?.g();return e.customGesturesClassifierOptions?(J(n=t=new sT,0,2,r=pE(e.customGesturesClassifierOptions,w8(this.h,sT,4)?.h())),J(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&w8(this.h,sT,4)?.g(),this.l(e)}Ja(e,t){return Ek(this),sk(this,e,t),eA(this)}Ka(e,t,n){return Ek(this),ck(this,e,n,t),eA(this)}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`hand_gestures`),mC(e,`hand_landmarks`),mC(e,`world_hand_landmarks`),mC(e,`handedness`);let t=new nC;l5(t,vT,this.j);let n=new cC;aC(n,`mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`HAND_GESTURES:hand_gestures`),sC(n,`LANDMARKS:hand_landmarks`),sC(n,`WORLD_LANDMARKS:world_hand_landmarks`),sC(n,`HANDEDNESS:handedness`),n.o(t),fC(e,n),this.g.attachProtoVectorListener(`hand_landmarks`,((e,t)=>{for(let t of e){e=nw(t);let n=[];for(let t of E8(e,tw,1))n.push({x:ox(t,1)??0,y:ox(t,2)??0,z:ox(t,3)??0,visibility:ox(t,4)??0});this.landmarks.push(n)}Q(this,t)})),this.g.attachEmptyPacketListener(`hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoVectorListener(`world_hand_landmarks`,((e,t)=>{for(let t of e){e=ew(t);let n=[];for(let t of E8(e,EC,1))n.push({x:ox(t,1)??0,y:ox(t,2)??0,z:ox(t,3)??0,visibility:ox(t,4)??0});this.worldLandmarks.push(n)}Q(this,t)})),this.g.attachEmptyPacketListener(`world_hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoVectorListener(`hand_gestures`,((e,t)=>{this.gestures.push(...tA(e,!1)),Q(this,t)})),this.g.attachEmptyPacketListener(`hand_gestures`,(e=>{Q(this,e)})),this.g.attachProtoVectorListener(`handedness`,((e,t)=>{this.handedness.push(...tA(e)),Q(this,t)})),this.g.attachEmptyPacketListener(`handedness`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function rA(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}nA.prototype.recognizeForVideo=nA.prototype.Ka,nA.prototype.recognize=nA.prototype.Ja,nA.prototype.setOptions=nA.prototype.o,nA.createFromModelPath=function(e,t){return ak(nA,e,{baseOptions:{modelAssetPath:t}})},nA.createFromModelBuffer=function(e,t){return ak(nA,e,{baseOptions:{modelAssetBuffer:t}})},nA.createFromOptions=function(e,t){return ak(nA,e,t)},nA.HAND_CONNECTIONS=Tk;var iA=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],J(e=this.h=new fT,0,1,t=new bw),this.s=new dT,J(this.h,0,3,this.s),this.j=new uT,J(this.h,0,2,this.j),cx(this.j,3,1),Y(this.j,2,.5),Y(this.s,2,.5),Y(this.h,4,.5)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return`numHands`in e&&cx(this.j,3,e.numHands??1),`minHandDetectionConfidence`in e&&Y(this.j,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&Y(this.h,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&Y(this.s,2,e.minHandPresenceConfidence??.5),this.l(e)}D(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],sk(this,e,t),rA(this)}F(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ck(this,e,n,t),rA(this)}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`hand_landmarks`),mC(e,`world_hand_landmarks`),mC(e,`handedness`);let t=new nC;l5(t,yT,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`LANDMARKS:hand_landmarks`),sC(n,`WORLD_LANDMARKS:world_hand_landmarks`),sC(n,`HANDEDNESS:handedness`),n.o(t),fC(e,n),this.g.attachProtoVectorListener(`hand_landmarks`,((e,t)=>{for(let t of e)e=nw(t),this.landmarks.push(gE(e));Q(this,t)})),this.g.attachEmptyPacketListener(`hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoVectorListener(`world_hand_landmarks`,((e,t)=>{for(let t of e)e=ew(t),this.worldLandmarks.push(_E(e));Q(this,t)})),this.g.attachEmptyPacketListener(`world_hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoVectorListener(`handedness`,((e,t)=>{var n=this.handedness,r=n.push;let i=[];for(let t of e){e=xC(t);let n=[];for(let t of e.g())n.push({score:ox(t,2)??0,index:ix(t,1)??0??-1,categoryName:ax(t,3)??``??``,displayName:ax(t,4)??``??``});i.push(n)}r.call(n,...i),Q(this,t)})),this.g.attachEmptyPacketListener(`handedness`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};iA.prototype.detectForVideo=iA.prototype.F,iA.prototype.detect=iA.prototype.D,iA.prototype.setOptions=iA.prototype.o,iA.createFromModelPath=function(e,t){return ak(iA,e,{baseOptions:{modelAssetPath:t}})},iA.createFromModelBuffer=function(e,t){return ak(iA,e,{baseOptions:{modelAssetBuffer:t}})},iA.createFromOptions=function(e,t){return ak(iA,e,t)},iA.HAND_CONNECTIONS=Tk;var aA=tk([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function oA(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function sA(e){try{if(!e.C)return e.h;e.C(e.h)}finally{uD(e)}}function cA(e,t){e=nw(e),t.push(gE(e))}var lA=class extends uk{constructor(e,t){super(new ik(e,t),`input_frames_image`,null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,J(e=this.j=new CT,0,1,t=new bw),this.J=new dT,J(this.j,0,2,this.J),this.Z=new bT,J(this.j,0,3,this.Z),this.s=new Cw,J(this.j,0,4,this.s),this.H=new eT,J(this.j,0,5,this.H),this.v=new xT,J(this.j,0,6,this.v),this.K=new ST,J(this.j,0,7,this.K),Y(this.s,2,.5),Y(this.s,3,.3),Y(this.H,2,.5),Y(this.v,2,.5),Y(this.v,3,.3),Y(this.K,2,.5),Y(this.J,2,.5)}get baseOptions(){return w8(this.j,bw,1)}set baseOptions(e){J(this.j,0,1,e)}o(e){return`minFaceDetectionConfidence`in e&&Y(this.s,2,e.minFaceDetectionConfidence??.5),`minFaceSuppressionThreshold`in e&&Y(this.s,3,e.minFaceSuppressionThreshold??.3),`minFacePresenceConfidence`in e&&Y(this.H,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`minPoseDetectionConfidence`in e&&Y(this.v,2,e.minPoseDetectionConfidence??.5),`minPoseSuppressionThreshold`in e&&Y(this.v,3,e.minPoseSuppressionThreshold??.3),`minPosePresenceConfidence`in e&&Y(this.K,2,e.minPosePresenceConfidence??.5),`outputPoseSegmentationMasks`in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),`minHandLandmarksConfidence`in e&&Y(this.J,2,e.minHandLandmarksConfidence??.5),this.l(e)}D(e,t,n){let r=typeof t==`function`?{}:t;return this.C=typeof t==`function`?t:n,oA(this),sk(this,e,r),sA(this)}F(e,t,n,r){let i=typeof n==`function`?{}:n;return this.C=typeof n==`function`?n:r,oA(this),ck(this,e,i,t),sA(this)}m(){var e=new hC;pC(e,`input_frames_image`),mC(e,`pose_landmarks`),mC(e,`pose_world_landmarks`),mC(e,`face_landmarks`),mC(e,`left_hand_landmarks`),mC(e,`left_hand_world_landmarks`),mC(e,`right_hand_landmarks`),mC(e,`right_hand_world_landmarks`);let t=new nC,n=new gS;g8(n,1,rb(`type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions`),``),function(e,t){if(t!=null){if(Array.isArray(t))o8(e,2,Tb(t));else{if(!(typeof t==`string`||t instanceof c4||i4(t)))throw Error(`invalid value in Any.value field: `+t+` expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array`);g8(e,2,l3(t,!1),o4())}}}(n,this.j.g());let r=new cC;aC(r,`mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph`),rx(r,8,gS,n),oC(r,`IMAGE:input_frames_image`),sC(r,`POSE_LANDMARKS:pose_landmarks`),sC(r,`POSE_WORLD_LANDMARKS:pose_world_landmarks`),sC(r,`FACE_LANDMARKS:face_landmarks`),sC(r,`LEFT_HAND_LANDMARKS:left_hand_landmarks`),sC(r,`LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks`),sC(r,`RIGHT_HAND_LANDMARKS:right_hand_landmarks`),sC(r,`RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks`),r.o(t),fC(e,r),cD(this,e),this.g.attachProtoListener(`pose_landmarks`,((e,t)=>{cA(e,this.h.poseLandmarks),Q(this,t)})),this.g.attachEmptyPacketListener(`pose_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoListener(`pose_world_landmarks`,((e,t)=>{var n=this.h.poseWorldLandmarks;e=ew(e),n.push(_E(e)),Q(this,t)})),this.g.attachEmptyPacketListener(`pose_world_landmarks`,(e=>{Q(this,e)})),this.outputPoseSegmentationMasks&&(sC(r,`POSE_SEGMENTATION_MASK:pose_segmentation_mask`),lD(this,`pose_segmentation_mask`),this.g.U(`pose_segmentation_mask`,((e,t)=>{this.h.poseSegmentationMasks=[lk(this,e,!0,!this.C)],Q(this,t)})),this.g.attachEmptyPacketListener(`pose_segmentation_mask`,(e=>{this.h.poseSegmentationMasks=[],Q(this,e)}))),this.g.attachProtoListener(`face_landmarks`,((e,t)=>{cA(e,this.h.faceLandmarks),Q(this,t)})),this.g.attachEmptyPacketListener(`face_landmarks`,(e=>{Q(this,e)})),this.outputFaceBlendshapes&&(mC(e,`extra_blendshapes`),sC(r,`FACE_BLENDSHAPES:extra_blendshapes`),this.g.attachProtoListener(`extra_blendshapes`,((e,t)=>{var n=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(e=xC(e),n.push(mE(e.g()??[]))),Q(this,t)})),this.g.attachEmptyPacketListener(`extra_blendshapes`,(e=>{Q(this,e)}))),this.g.attachProtoListener(`left_hand_landmarks`,((e,t)=>{cA(e,this.h.leftHandLandmarks),Q(this,t)})),this.g.attachEmptyPacketListener(`left_hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoListener(`left_hand_world_landmarks`,((e,t)=>{var n=this.h.leftHandWorldLandmarks;e=ew(e),n.push(_E(e)),Q(this,t)})),this.g.attachEmptyPacketListener(`left_hand_world_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoListener(`right_hand_landmarks`,((e,t)=>{cA(e,this.h.rightHandLandmarks),Q(this,t)})),this.g.attachEmptyPacketListener(`right_hand_landmarks`,(e=>{Q(this,e)})),this.g.attachProtoListener(`right_hand_world_landmarks`,((e,t)=>{var n=this.h.rightHandWorldLandmarks;e=ew(e),n.push(_E(e)),Q(this,t)})),this.g.attachEmptyPacketListener(`right_hand_world_landmarks`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};lA.prototype.detectForVideo=lA.prototype.F,lA.prototype.detect=lA.prototype.D,lA.prototype.setOptions=lA.prototype.o,lA.createFromModelPath=function(e,t){return ak(lA,e,{baseOptions:{modelAssetPath:t}})},lA.createFromModelBuffer=function(e,t){return ak(lA,e,{baseOptions:{modelAssetBuffer:t}})},lA.createFromOptions=function(e,t){return ak(lA,e,t)},lA.HAND_CONNECTIONS=Tk,lA.POSE_CONNECTIONS=aA,lA.FACE_LANDMARKS_LIPS=fk,lA.FACE_LANDMARKS_LEFT_EYE=pk,lA.FACE_LANDMARKS_LEFT_EYEBROW=mk,lA.FACE_LANDMARKS_LEFT_IRIS=hk,lA.FACE_LANDMARKS_RIGHT_EYE=gk,lA.FACE_LANDMARKS_RIGHT_EYEBROW=_k,lA.FACE_LANDMARKS_RIGHT_IRIS=vk,lA.FACE_LANDMARKS_FACE_OVAL=yk,lA.FACE_LANDMARKS_CONTOURS=bk,lA.FACE_LANDMARKS_TESSELATION=xk;var uA=class extends uk{constructor(e,t){super(new ik(e,t),`input_image`,`norm_rect`,!0),this.j={classifications:[]},J(e=this.h=new ET,0,1,t=new bw)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return J(this.h,0,2,pE(e,w8(this.h,pw,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},sk(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},ck(this,e,n,t),this.j}m(){var e=new hC;pC(e,`input_image`),pC(e,`norm_rect`),mC(e,`classifications`);let t=new nC;l5(t,eE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.image_classifier.ImageClassifierGraph`),oC(n,`IMAGE:input_image`),oC(n,`NORM_RECT:norm_rect`),sC(n,`CLASSIFICATIONS:classifications`),n.o(t),fC(e,n),this.g.attachProtoListener(`classifications`,((e,t)=>{var n,r;this.j=(n=sw(e),r={classifications:E8(n,ow,1).map((e=>mE(w8(e,yC,4)?.g()??[],ix(e,2)??0,ax(e,3)??``)))},eb(i8(n,2))!=null&&(r.timestampMs=eb(i8(n,2))??0),r),Q(this,t)})),this.g.attachEmptyPacketListener(`classifications`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};uA.prototype.classifyForVideo=uA.prototype.ta,uA.prototype.classify=uA.prototype.sa,uA.prototype.setOptions=uA.prototype.o,uA.createFromModelPath=function(e,t){return ak(uA,e,{baseOptions:{modelAssetPath:t}})},uA.createFromModelBuffer=function(e,t){return ak(uA,e,{baseOptions:{modelAssetBuffer:t}})},uA.createFromOptions=function(e,t){return ak(uA,e,t)};var dA=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!0),this.h=new tE,this.embeddings={embeddings:[]},J(e=this.h,0,1,t=new bw)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){var t=this.h,n=w8(this.h,hw,2);return n=n?n.clone():new hw,e.l2Normalize===void 0?`l2Normalize`in e&&o8(n,1):sx(n,1,e.l2Normalize),e.quantize===void 0?`quantize`in e&&o8(n,2):sx(n,2,e.quantize),J(t,0,2,n),this.l(e)}za(e,t){return sk(this,e,t),this.embeddings}Aa(e,t,n){return ck(this,e,n,t),this.embeddings}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`embeddings_out`);let t=new nC;l5(t,nE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`EMBEDDINGS:embeddings_out`),n.o(t),fC(e,n),this.g.attachProtoListener(`embeddings_out`,((e,t)=>{var n;e=fw(e),this.embeddings=(n=e,{embeddings:E8(n,uw,1).map((e=>{let t={headIndex:ix(e,3)??0??-1,headName:ax(e,4)??``??``};if(C8(e,cw,v8(e,1))!==void 0)e=d8(e=w8(e,cw,v8(e,1)),1,v6,u8()),t.floatEmbedding=e.slice();else{let n=new Uint8Array;t.quantizedEmbedding=w8(e,lw,v8(e,2))?.oa()?.h()??n}return t})),timestampMs:eb(i8(n,2))??0}),Q(this,t)})),this.g.attachEmptyPacketListener(`embeddings_out`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};dA.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=yE(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error(`Cannot compute cosine similarity between quantized and float embeddings.`);e=yE(vE(e.quantizedEmbedding),vE(t.quantizedEmbedding))}return e},dA.prototype.embedForVideo=dA.prototype.Aa,dA.prototype.embed=dA.prototype.za,dA.prototype.setOptions=dA.prototype.o,dA.createFromModelPath=function(e,t){return ak(dA,e,{baseOptions:{modelAssetPath:t}})},dA.createFromModelBuffer=function(e,t){return ak(dA,e,{baseOptions:{modelAssetBuffer:t}})},dA.createFromOptions=function(e,t){return ak(dA,e,t)};var fA=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function pA(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function mA(e){try{let t=new fA(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{uD(e)}}fA.prototype.close=fA.prototype.close;var hA=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sE,this.v=new rE,J(this.h,0,3,this.v),J(e=this.h,0,1,t=new bw)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&o8(this.h,2):o8(this.h,2,rb(e.displayNamesLocale)),`outputCategoryMask`in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),`outputConfidenceMasks`in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}I(){{let e=this,t=E8(e.da(),cC,1).filter((e=>(ax(e,1)??``).includes(`mediapipe.tasks.TensorsToSegmentationCalculator`)));if(e.s=[],t.length>1)throw Error(`The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.`);t.length===1&&(w8(t[0],nC,7)?.l()?.g()??new Map).forEach(((t,n)=>{e.s[Number(n)]=ax(t,1)??``}))}}segment(e,t,n){let r=typeof t==`function`?{}:t;return this.j=typeof t==`function`?t:n,pA(this),sk(this,e,r),mA(this)}Ma(e,t,n,r){let i=typeof n==`function`?{}:n;return this.j=typeof n==`function`?n:r,pA(this),ck(this,e,i,t),mA(this)}Da(){return this.s}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`);let t=new nC;l5(t,cE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),n.o(t),fC(e,n),cD(this,e),this.outputConfidenceMasks&&(mC(e,`confidence_masks`),sC(n,`CONFIDENCE_MASKS:confidence_masks`),lD(this,`confidence_masks`),this.g.ca(`confidence_masks`,((e,t)=>{this.confidenceMasks=e.map((e=>lk(this,e,!0,!this.j))),Q(this,t)})),this.g.attachEmptyPacketListener(`confidence_masks`,(e=>{this.confidenceMasks=[],Q(this,e)}))),this.outputCategoryMask&&(mC(e,`category_mask`),sC(n,`CATEGORY_MASK:category_mask`),lD(this,`category_mask`),this.g.U(`category_mask`,((e,t)=>{this.categoryMask=lk(this,e,!1,!this.j),Q(this,t)})),this.g.attachEmptyPacketListener(`category_mask`,(e=>{this.categoryMask=void 0,Q(this,e)}))),mC(e,`quality_scores`),sC(n,`QUALITY_SCORES:quality_scores`),this.g.attachFloatVectorListener(`quality_scores`,((e,t)=>{this.qualityScores=e,Q(this,t)})),this.g.attachEmptyPacketListener(`quality_scores`,(e=>{this.categoryMask=void 0,Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hA.prototype.getLabels=hA.prototype.Da,hA.prototype.segmentForVideo=hA.prototype.Ma,hA.prototype.segment=hA.prototype.segment,hA.prototype.setOptions=hA.prototype.o,hA.createFromModelPath=function(e,t){return ak(hA,e,{baseOptions:{modelAssetPath:t}})},hA.createFromModelBuffer=function(e,t){return ak(hA,e,{baseOptions:{modelAssetBuffer:t}})},hA.createFromOptions=function(e,t){return ak(hA,e,t)};var gA=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};gA.prototype.close=gA.prototype.close;var _A=class extends X{constructor(e){super(e)}},vA=[0,T9,-2],yA=[0,v9,-3,tS,v9,-1],bA=[0,yA],xA=[0,yA,T9,-1],SA=class extends X{constructor(e){super(e)}},CA=[0,v9,-1,tS],wA=class extends X{constructor(e){super(e)}},TA=class extends X{constructor(e){super(e)}},EA=[1,2,3,4,5,6,7,8,9,10,14,15],ej=class extends X{constructor(e){super(e)}};ej.prototype.g=hS([0,oS,[0,EA,sS,yA,sS,[0,yA,vA],sS,bA,sS,[0,bA,vA],sS,CA,sS,[0,v9,-3,tS,dS],sS,[0,v9,-3,tS],sS,[0,aS,v9,-2,tS,T9,tS,-1,2,v9,vA],sS,xA,sS,[0,xA,vA],v9,vA,aS,sS,[0,v9,-3,tS,vA,-1],sS,[0,oS,CA]],aS,[0,aS,T9,-1,tS]]);var tj=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect_in`,!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sE,this.s=new rE,J(this.h,0,3,this.s),J(e=this.h,0,1,t=new bw)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return`outputCategoryMask`in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),`outputConfidenceMasks`in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,r){let i=typeof n==`function`?{}:n;this.j=typeof n==`function`?n:r,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.B+1,r=new ej;let a=new TA;var o=new _A;if(cx(o,1,255),J(a,0,12,o),t.keypoint&&t.scribble)throw Error(`Cannot provide both keypoint and scribble.`);if(t.keypoint){var s=new SA;sx(s,3,!0),Y(s,1,t.keypoint.x),Y(s,2,t.keypoint.y),ex(a,5,EA,s)}else{if(!t.scribble)throw Error(`Must provide either a keypoint or a scribble.`);for(s of(o=new wA,t.scribble))sx(t=new SA,3,!0),Y(t,1,s.x),Y(t,2,s.y),rx(o,1,SA,t);ex(a,15,EA,o)}rx(r,1,TA,a),this.g.addProtoToStream(r.g(),`drishti.RenderData`,`roi_in`,n),sk(this,e,i);e:{try{let e=new gA(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=e;break e}this.j(e)}finally{uD(this)}c=void 0}return c}m(){var e=new hC;pC(e,`image_in`),pC(e,`roi_in`),pC(e,`norm_rect_in`);let t=new nC;l5(t,cE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph`),oC(n,`IMAGE:image_in`),oC(n,`ROI:roi_in`),oC(n,`NORM_RECT:norm_rect_in`),n.o(t),fC(e,n),cD(this,e),this.outputConfidenceMasks&&(mC(e,`confidence_masks`),sC(n,`CONFIDENCE_MASKS:confidence_masks`),lD(this,`confidence_masks`),this.g.ca(`confidence_masks`,((e,t)=>{this.confidenceMasks=e.map((e=>lk(this,e,!0,!this.j))),Q(this,t)})),this.g.attachEmptyPacketListener(`confidence_masks`,(e=>{this.confidenceMasks=[],Q(this,e)}))),this.outputCategoryMask&&(mC(e,`category_mask`),sC(n,`CATEGORY_MASK:category_mask`),lD(this,`category_mask`),this.g.U(`category_mask`,((e,t)=>{this.categoryMask=lk(this,e,!1,!this.j),Q(this,t)})),this.g.attachEmptyPacketListener(`category_mask`,(e=>{this.categoryMask=void 0,Q(this,e)}))),mC(e,`quality_scores`),sC(n,`QUALITY_SCORES:quality_scores`),this.g.attachFloatVectorListener(`quality_scores`,((e,t)=>{this.qualityScores=e,Q(this,t)})),this.g.attachEmptyPacketListener(`quality_scores`,(e=>{this.categoryMask=void 0,Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};tj.prototype.segment=tj.prototype.segment,tj.prototype.setOptions=tj.prototype.o,tj.createFromModelPath=function(e,t){return ak(tj,e,{baseOptions:{modelAssetPath:t}})},tj.createFromModelBuffer=function(e,t){return ak(tj,e,{baseOptions:{modelAssetBuffer:t}})},tj.createFromOptions=function(e,t){return ak(tj,e,t)};var nj=class extends uk{constructor(e,t){super(new ik(e,t),`input_frame_gpu`,`norm_rect`,!1),this.j={detections:[]},J(e=this.h=new lE,0,1,t=new bw)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&o8(this.h,2):o8(this.h,2,rb(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&o8(this.h,3):cx(this.h,3,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&o8(this.h,4):Y(this.h,4,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&o8(this.h,5):lx(this.h,5,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&o8(this.h,6):lx(this.h,6,e.categoryDenylist),this.l(e)}D(e,t){return this.j={detections:[]},sk(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},ck(this,e,n,t),this.j}m(){var e=new hC;pC(e,`input_frame_gpu`),pC(e,`norm_rect`),mC(e,`detections`);let t=new nC;l5(t,uE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.ObjectDetectorGraph`),oC(n,`IMAGE:input_frame_gpu`),oC(n,`NORM_RECT:norm_rect`),sC(n,`DETECTIONS:detections`),n.o(t),fC(e,n),this.g.attachProtoVectorListener(`detections`,((e,t)=>{for(let t of e)e=TC(t),this.j.detections.push(hE(e));Q(this,t)})),this.g.attachEmptyPacketListener(`detections`,(e=>{Q(this,e)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};nj.prototype.detectForVideo=nj.prototype.F,nj.prototype.detect=nj.prototype.D,nj.prototype.setOptions=nj.prototype.o,nj.createFromModelPath=async function(e,t){return ak(nj,e,{baseOptions:{modelAssetPath:t}})},nj.createFromModelBuffer=function(e,t){return ak(nj,e,{baseOptions:{modelAssetBuffer:t}})},nj.createFromOptions=function(e,t){return ak(nj,e,t)};var rj=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function ij(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function aj(e){try{let t=new rj(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.s)return t;e.s(t)}finally{uD(e)}}rj.prototype.close=rj.prototype.close;var oj=class extends uk{constructor(e,t){super(new ik(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,J(e=this.h=new dE,0,1,t=new bw),this.v=new ST,J(this.h,0,3,this.v),this.j=new xT,J(this.h,0,2,this.j),cx(this.j,4,1),Y(this.j,2,.5),Y(this.v,2,.5),Y(this.h,4,.5)}get baseOptions(){return w8(this.h,bw,1)}set baseOptions(e){J(this.h,0,1,e)}o(e){return`numPoses`in e&&cx(this.j,4,e.numPoses??1),`minPoseDetectionConfidence`in e&&Y(this.j,2,e.minPoseDetectionConfidence??.5),`minTrackingConfidence`in e&&Y(this.h,4,e.minTrackingConfidence??.5),`minPosePresenceConfidence`in e&&Y(this.v,2,e.minPosePresenceConfidence??.5),`outputSegmentationMasks`in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}D(e,t,n){let r=typeof t==`function`?{}:t;return this.s=typeof t==`function`?t:n,ij(this),sk(this,e,r),aj(this)}F(e,t,n,r){let i=typeof n==`function`?{}:n;return this.s=typeof n==`function`?n:r,ij(this),ck(this,e,i,t),aj(this)}m(){var e=new hC;pC(e,`image_in`),pC(e,`norm_rect`),mC(e,`normalized_landmarks`),mC(e,`world_landmarks`),mC(e,`segmentation_masks`);let t=new nC;l5(t,fE,this.h);let n=new cC;aC(n,`mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph`),oC(n,`IMAGE:image_in`),oC(n,`NORM_RECT:norm_rect`),sC(n,`NORM_LANDMARKS:normalized_landmarks`),sC(n,`WORLD_LANDMARKS:world_landmarks`),n.o(t),fC(e,n),cD(this,e),this.g.attachProtoVectorListener(`normalized_landmarks`,((e,t)=>{this.landmarks=[];for(let t of e)e=nw(t),this.landmarks.push(gE(e));Q(this,t)})),this.g.attachEmptyPacketListener(`normalized_landmarks`,(e=>{this.landmarks=[],Q(this,e)})),this.g.attachProtoVectorListener(`world_landmarks`,((e,t)=>{this.worldLandmarks=[];for(let t of e)e=ew(t),this.worldLandmarks.push(_E(e));Q(this,t)})),this.g.attachEmptyPacketListener(`world_landmarks`,(e=>{this.worldLandmarks=[],Q(this,e)})),this.outputSegmentationMasks&&(sC(n,`SEGMENTATION_MASK:segmentation_masks`),lD(this,`segmentation_masks`),this.g.ca(`segmentation_masks`,((e,t)=>{this.segmentationMasks=e.map((e=>lk(this,e,!0,!this.s))),Q(this,t)})),this.g.attachEmptyPacketListener(`segmentation_masks`,(e=>{this.segmentationMasks=[],Q(this,e)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};oj.prototype.detectForVideo=oj.prototype.F,oj.prototype.detect=oj.prototype.D,oj.prototype.setOptions=oj.prototype.o,oj.createFromModelPath=function(e,t){return ak(oj,e,{baseOptions:{modelAssetPath:t}})},oj.createFromModelBuffer=function(e,t){return ak(oj,e,{baseOptions:{modelAssetBuffer:t}})},oj.createFromOptions=function(e,t){return ak(oj,e,t)},oj.POSE_CONNECTIONS=aA;var sj=`https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,cj=`./models/hand_landmarker.task`,lj=new class{constructor(){G(this,`lm`,null),G(this,`state`,`idle`),G(this,`delegate`,``),G(this,`modelSource`,``),G(this,`numHands`,2),G(this,`listeners`,new Set),G(this,`stateListeners`,new Set),G(this,`running`,!1),G(this,`lastTs`,0),G(this,`rvfcHandle`,0),G(this,`rafHandle`,0),G(this,`inferMs`,[]),G(this,`detectTimes`,[]),G(this,`lastError`,``),G(this,`handsSeen`,0),G(this,`make`,null),G(this,`probe`,null),G(this,`probeState`,`off`),G(this,`probeMs`,[]),G(this,`lastProbe`,0),G(this,`framesSinceInit`,0),G(this,`worker`,null),G(this,`inFlight`,null),G(this,`frameId`,0),G(this,`nextAt`,0),G(this,`sim`,!1),G(this,`cpuOnly`,0),G(this,`firstFrameAt`,0),K.on(()=>{if(!this.running)return;let e=K.video;this.rvfcHandle&&e.cancelVideoFrameCallback&&e.cancelVideoFrameCallback(this.rvfcHandle),cancelAnimationFrame(this.rafHandle),this.schedule()})}onState(e){return this.stateListeners.add(e),()=>this.stateListeners.delete(e)}emitState(){for(let e of this.stateListeners)e()}async init(){if(this.state!==`ready`&&this.state!==`loading`){if(this.state=`loading`,this.emitState(),await this.initWorker())this.state=`ready`,this.emitState();else{try{let e=await wE.forVisionTasks(new URL(`./mediapipe/wasm`,document.baseURI).href),t=sj;try{let e=await fetch(cj,{method:`HEAD`}),n=e.headers.get(`content-type`)??``;e.ok&&!n.includes(`text/html`)&&(e.headers.get(`content-length`)??`1`)!==`0`&&(t=cj)}catch{}this.modelSource=t===cj?`local`:`googleapis`,this.numHands=1;let n=this.make=n=>iA.createFromOptions(e,{baseOptions:{modelAssetPath:t,delegate:n},runningMode:`VIDEO`,numHands:this.numHands,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),r=N.settings.forceCPU||N.settings.delegateChoice===`CPU`;if(this.probeState=r?`done`:`off`,this.framesSinceInit=0,this.handsSeen=0,r)this.lm=await n(`CPU`),this.delegate=`CPU`;else try{this.lm=await n(`GPU`),this.delegate=`GPU`}catch{this.lm=await n(`CPU`),this.delegate=`CPU`}this.state=`ready`}catch(e){console.error(e),this.lastError=String(e?.message??e).slice(0,120),this.state=`error`}this.emitState()}}}initWorker(){return typeof Worker>`u`||typeof createImageBitmap>`u`||typeof OffscreenCanvas>`u`?Promise.resolve(!1):new Promise(e=>{let t=!1,n=n=>{t||(t=!0,clearTimeout(i),n||(r.terminate(),this.worker=null),e(n))},r=new Worker(new URL(`./mediapipe/hand-worker.js`,document.baseURI)),i=setTimeout(()=>n(!1),4e4);r.onerror=e=>{console.warn(`worker`,e.message),t?this.dropWorker(e.message):n(!1)},r.onmessage=e=>{let t=e.data;if(t.type===`ready`)this.worker=r,this.delegate=t.delegate,this.modelSource=`local`,n(!0);else if(t.type===`fatal`)console.warn(`worker`,t.error),n(!1);else if(t.type===`settled`)N.settings.forceCPU||(N.settings.delegateChoice=t.delegate,Te());else if(t.type===`result`||t.type===`error`){let e=this.inFlight;if(!e||e.id!==t.id)return;if(this.inFlight=null,t.type===`error`){this.lastError=t.error.slice(0,120);return}this.lastError=``,this.delegate=t.delegate,e.sid===K.streamId&&K.state===`on`&&this.deliver(t.landmarks,t.handedness,e.t,t.ms,e.sid,e.srcW,e.srcH)}},r.postMessage({type:`init`,wasm:new URL(`./mediapipe/wasm`,document.baseURI).href,model:new URL(cj,document.baseURI).href,delegate:N.settings.forceCPU?`CPU`:N.settings.delegateChoice??`auto`,two:N.settings.detectTwo})})}dropWorker(e){this.worker?.terminate(),this.worker=null,this.inFlight=null,this.lastError=e,this.initWorker=()=>Promise.resolve(!1),this.state=`idle`,this.init()}async sendFrame(e){let t=performance.now();if(this.inFlight){t-this.inFlight.at>1e4&&this.dropWorker(`worker timeout`);return}let n={id:++this.frameId,t,sid:K.streamId,at:t,srcW:e.videoWidth,srcH:e.videoHeight};this.inFlight=n;let r=Math.min(1,640/Math.max(n.srcW,n.srcH));try{let t=await createImageBitmap(e,{resizeWidth:Math.round(n.srcW*r),resizeHeight:Math.round(n.srcH*r),resizeQuality:`low`}).catch(()=>createImageBitmap(e));if(this.inFlight!==n||!this.worker){t.close();return}this.worker.postMessage({type:`frame`,id:n.id,bmp:t},[t])}catch(e){this.inFlight=null,this.lastError=String(e?.message??e).slice(0,120)}}async setNumHands(e){this.worker?.postMessage({type:`two`,two:e===2}),this.numHands=e,this.lm&&await this.lm.setOptions({numHands:e})}subscribe(e){return this.listeners.add(e),this.ensureLoop(),()=>{this.listeners.delete(e),this.listeners.size||this.stopLoop()}}resetStats(){this.inferMs=[],this.detectTimes=[]}ensureLoop(){this.running||(this.running=!0,this.schedule())}stopLoop(){this.running=!1;let e=K.video;this.rvfcHandle&&e.cancelVideoFrameCallback&&e.cancelVideoFrameCallback(this.rvfcHandle),cancelAnimationFrame(this.rafHandle)}schedule(){if(!this.running)return;let e=K.video;typeof e.requestVideoFrameCallback==`function`&&K.state===`on`?this.rvfcHandle=e.requestVideoFrameCallback(()=>this.frame()):this.rafHandle=requestAnimationFrame(()=>this.frame())}interval(){let e=this.detectTimes.slice(-8);return e.length<3?0:pe(e.slice(1).map((t,n)=>t-e[n]))??0}isFresh(e,t){return!!e&&t-e.done<Math.max(250,2.5*this.interval())}checkDelegate(e,t){if(this.sim||this.delegate!==`GPU`||this.probeState===`done`)return;let n=pe(this.inferMs.slice(-8))??0,r=this.framesSinceInit>=6&&n>90;if(t>0&&this.framesSinceInit>=6&&!r){this.settle(`GPU`);return}let i=this.handsSeen===0&&performance.now()-this.firstFrameAt>1500;if(!r&&!i)return;if(this.probeState===`off`){this.probeState=`loading`,this.make(`CPU`).then(e=>{this.probe=e,this.probeMs=[],this.probeState=`on`}).catch(()=>{this.probeState=`done`});return}if(this.probeState!==`on`||performance.now()-this.lastProbe<(t>0?0:700))return;let a=performance.now(),o=this.probe.detectForVideo(e,a);this.lastProbe=performance.now(),this.probeMs.push(this.lastProbe-a);let s=o.landmarks?.length??0;s>0&&t===0?++this.cpuOnly>=2&&this.settle(`CPU`):s>0&&t>0&&this.probeMs.length>=4&&this.settle((pe(this.probeMs.slice(-3))??1e9)<n?`CPU`:`GPU`)}settle(e){this.probeState=`done`,e===`CPU`&&this.probe?(this.lm?.close(),this.lm=this.probe,this.delegate=`CPU`,this.numHands!==2&&this.lm.setOptions({numHands:this.numHands}),this.inferMs=[],this.detectTimes=[]):this.probe?.close(),this.probe=null,N.settings.delegateChoice!==e&&(N.settings.delegateChoice=e,Te())}frame(){if(this.running){try{this.detect(),this.worker||(this.lastError=``)}catch(e){console.warn(e),this.lastError=String(e?.message??e).slice(0,120)}this.schedule()}}detect(){let e=K.video;if(!this.lm&&!this.sim&&!this.worker||this.state!==`ready`||K.state!==`on`||e.readyState<2||!e.videoWidth||document.hidden)return;if(this.worker){this.sendFrame(e);return}if(performance.now()<this.nextAt)return;let t=K.streamId,n=performance.now();n<=this.lastTs&&(n=this.lastTs+1),this.lastTs=n;let r=performance.now(),i=this.sim?dj():this.lm.detectForVideo(e,n),a=performance.now(),o=a-r;this.nextAt=a+Math.min(o*.4,40),t===K.streamId&&(this.deliver(i.landmarks??[],i.handedness,n,o,t,e.videoWidth,e.videoHeight),this.checkDelegate(e,i.landmarks?.length??0))}deliver(e,t,n,r,i,a,o){let s=performance.now();this.inferMs.push(r),this.inferMs.length>600&&this.inferMs.shift(),this.detectTimes.push(n),this.detectTimes.length>120&&this.detectTimes.shift();let c=e.length;this.framesSinceInit++||(this.firstFrameAt=s),c&&this.handsSeen++;let l={t:n,done:s,streamId:i,hands:c,lms:null,raw:null,handedness:`?`,issue:`none`,palmFrac:0,srcW:a,srcH:o,inferMs:r};if(c>=1){let n=e[0];if(l.lms=n,l.handedness=t?.[0]?.[0]?.categoryName??`?`,c>1)l.issue=`multi`;else{let e=j(n,a,o);l.issue=e.issue,l.palmFrac=e.palmFrac,e.issue===`ok`&&(l.raw=x(n,a,o))}}for(let e of this.listeners)e(l)}detectHz(){let e=this.detectTimes;if(e.length<5)return null;let t=e[e.length-1]-e[0];return t>0?(e.length-1)*1e3/t:null}};function uj(e,t,n){let r=[{x:.5,y:.78,z:0}],i=[[-.09,-.06],[-.045,-.16],[0,-.17],[.045,-.16],[.085,-.13]],a={open:[!0,!0,!0,!0,!0],fist:[!1,!1,!1,!1,!1],v:[!1,!0,!0,!1,!1],point:[!1,!0,!1,!1,!1],thumb:[!0,!1,!1,!1,!1],rock:[!1,!0,!1,!1,!0],pinky:[!1,!1,!1,!1,!0],three:[!1,!0,!0,!0,!1]},o=a[e]??a.open;for(let e=0;e<5;e++){let[t,n]=i[e];for(let i=1;i<=4;i++){let a,s;i===1?(a=t*.8,s=n*.6):o[e]?(a=t*(1+.25*(i-1)),s=n-(e===0?.03:.055)*(i-1)):(a=t*(1-.15*(i-1)),s=n*(1-.18*(i-1))+.01*(i-1)),r.push({x:a,y:s,z:-.01*i})}}let s=()=>(Math.random()-.5)*.004;return r.map((e,r)=>r===0?{x:.5+t,y:.78,z:0}:{x:.5+t+e.x*n+s(),y:.78+e.y*n+s(),z:e.z+s()})}function dj(){let e=window,t=e.__simPose??`none`,n=e.__simScale??1.6;return t===`none`?{landmarks:[],handedness:[]}:t===`two`?{landmarks:[uj(`open`,-.2,n),uj(`open`,.2,n)],handedness:[[{categoryName:`Right`}],[{categoryName:`Left`}]]}:{landmarks:[fj(uj(t,e.__simX??0,n),e.__simRot??0)],handedness:[[{categoryName:`Right`}]]}}function fj(e,t){let n=t*Math.PI/180,r=K.video,i=r.videoWidth?r.videoHeight/r.videoWidth:1;return e.map(t=>{let r=t.x-e[0].x,a=(t.y-e[0].y)*i;return{x:e[0].x+r*Math.cos(n)-a*Math.sin(n),y:e[0].y+(r*Math.sin(n)+a*Math.cos(n))/i,z:t.z}})}var pj={holdMs:300,minPreds:3,cutMs:100,fadeMs:250,gapMs:400,graceEnabled:!1,graceMs:450},mj=class{constructor(e={}){G(this,`p`,void 0),G(this,`active`,null),G(this,`emitting`,!1),G(this,`pending`,null),G(this,`lossSince`,null),G(this,`lossCause`,`loss`),G(this,`rejectSince`,null),G(this,`cutAt`,null),G(this,`lastInput`,null),G(this,`rejecting`,!1),G(this,`pendingOk`,0),G(this,`events`,[]),G(this,`interval`,0),this.p={...pj,...e}}reset(){this.active=null,this.emitting=!1,this.pending=null,this.lossSince=null,this.rejectSince=null,this.cutAt=null,this.lastInput=null,this.rejecting=!1}gap(){return Math.max(this.p.gapMs,2.5*this.interval)}emit(e){this.events.push(e)}cut(e,t){this.active&&this.emitting&&(this.emitting=!1,this.cutAt=e,this.emit({type:`cut`,label:this.active,t:e,cause:t})),this.lossSince=null,this.rejectSince=null}update(e,t){if(this.events=[],this.lastInput!=null&&e-this.lastInput>this.gap()&&(this.pending=null),this.lastInput=e,this.rejecting=t.hand&&!t.multi&&t.label==null,!t.hand||t.multi)return this.pending=null,this.rejectSince=null,this.active&&this.emitting&&this.lossSince==null&&(this.lossSince=e,this.lossCause=t.multi?`multi`:`loss`),this.step(e),this.events;if(t.label==null)return(!this.p.graceEnabled||!this.pending||e-this.pendingOk>Math.max(200,1.5*this.interval))&&(this.pending=null),this.active&&this.emitting&&(this.p.graceEnabled?(this.lossSince=null,this.rejectSince??(this.rejectSince=e)):this.lossSince??(this.lossSince=e,this.lossCause=`reject`)),this.step(e),this.events;let n=t.label;return this.active===n&&this.emitting?(this.pending=null,this.lossSince=null,this.rejectSince=null,this.events):(this.lossSince=null,this.rejectSince=null,this.pending&&this.pending.label===n?this.pending.count++:this.pending={label:n,since:e,count:1},this.pendingOk=e,e-this.pending.since>=this.p.holdMs&&this.pending.count>=this.p.minPreds&&(this.active&&this.emitting?this.emit({type:`switch`,from:this.active,to:n,t:e}):this.emit({type:`activate`,label:n,t:e}),this.active=n,this.emitting=!0,this.pending=null,this.rejectSince=null,this.cutAt=null),this.step(e),this.events)}tick(e){return this.events=[],this.step(e)}step(e){return this.active&&this.emitting&&(this.lossSince!=null&&e-this.lossSince>=Math.max(this.p.cutMs,Math.min(1.4*this.interval,180))?this.cut(e,this.lossCause):this.rejectSince!=null&&e-this.rejectSince>=this.p.graceMs?this.cut(e,`reject`):this.lastInput!=null&&e-this.lastInput>=Math.max(this.p.cutMs+50,2.5*this.interval)&&this.cut(e,`stale`)),this.active&&!this.emitting&&this.cutAt!=null&&e-this.cutAt>=this.p.fadeMs&&(this.emit({type:`end`,label:this.active,t:e}),this.active=null,this.cutAt=null),this.pending&&this.lastInput!=null&&e-this.lastInput>this.gap()&&(this.pending=null),this.events}view(e){let t=this.pending?Math.min(1,(e-this.pending.since)/this.p.holdMs):0;return{active:this.active,emitting:this.emitting,dimmed:!!(this.emitting&&(this.rejectSince!=null||this.pending&&this.pending.label!==this.active)),pendingLabel:this.pending?.label??null,pendingProgress:t,rejecting:this.rejecting}}},hj={solaris:[0xff7a1c,0xffe2a0],abyss:[8009215,0xffa8e8],glacia:[3123455,0xe2faff],voltaris:[3828735,0xd6e4ff],ignis:[0xff3a0a,0xffc860],aqua:[0xf8cff,0x9ff6ff],sakura:[0xff4a92,0xffd6e8],portal:[1104040,0xc0ffec]},gj=`varying vec2 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix*viewMatrix*w; }`,_j=`
varying vec2 vP;
uniform vec2 uC; uniform vec2 uRes; uniform float uW; uniform float uI; uniform float uCharge; uniform float uTime; uniform float uReduce;
uniform vec3 uA; uniform vec3 uB;
uniform vec4 uRing[4]; uniform vec4 uRing2[4]; // (tâm x, tâm y, bán kính, độ sáng) · (độ răng cưa, mầm, gai, 0)
uniform vec4 uOrb; uniform vec2 uOrbDir; uniform vec4 uBoom; // boom: (x, y, tiến độ, bật)

float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y), f.z); }
void main(){
  vec3 col = vec3(0.0);
  if (uI > 0.01) {
    vec2 p = vP - uC; float r = length(p) + 1e-3; vec2 dir = p/r;
    float a = n3(vec3(dir*2.8, uTime*0.55)), b = n3(vec3(dir*8.0, uTime*0.9 + 5.0));
    float rays = pow(clamp(a*1.35, 0.0, 1.0), 3.5)*(0.45 + b);
    float reach = uW*(0.8 + 2.0*uCharge);
    col += mix(uA, uB, rays*0.7)*rays*exp(-r/reach)*(0.35 + 0.85*uCharge)*uI;
    col += uA*exp(-r/(uW*(0.55 + 0.5*uCharge)))*(0.10 + 0.13*uCharge)*uI;
    // tia điện phóng quanh lõi khi đã nạp
    if (uCharge > 0.35 && uReduce < 0.5) {
      float fr = floor(uTime*13.0);
      for (int i = 0; i < 4; i++) {
        float fi = float(i); float hh = h3(vec3(fr, fi*3.7, 1.3)); if (hh < 0.35) continue;
        float an = 6.28318*h3(vec3(floor(uTime*13.0/3.0), fi, 9.1)) + hh*0.5;
        vec2 d0 = vec2(cos(an), sin(an)); float al = dot(p, d0); if (al < uW*0.35) continue;
        float pe = p.x*d0.y - p.y*d0.x; float len = uW*(1.1 + 1.2*uCharge*hh);
        float off = (n3(vec3(al/uW*5.5, fr, fi)) - 0.5)*uW*0.75 + (n3(vec3(al/uW*17.0, fr, fi + 9.0)) - 0.5)*uW*0.22;
        float d = abs(pe - off*smoothstep(uW*0.3, uW*0.9, al));
        float k = min(1.6, 1.5/(d + 0.6))*(1.0 - smoothstep(len*0.55, len, al));
        col += (uB*k + uA*exp(-d/(uW*0.07))*0.5*(1.0 - smoothstep(len*0.5, len, al)))*uI*smoothstep(0.35, 0.8, uCharge);
      }
    }
  }
  for (int i = 0; i < 4; i++) {
    float al = uRing[i].w; if (al < 0.01) continue;
    vec2 p = vP - uRing[i].xy; float r = length(p) + 1e-3; vec2 dir = p/r; float R = uRing[i].z;
    if (abs(r - R) > uW*1.6) continue;
    float jag = uRing2[i].x, sd = uRing2[i].y;
    float el = jag > 0.01 ? ((n3(vec3(dir*22.0, sd + floor(uTime*18.0))) - 0.5)*1.5 + (n3(vec3(dir*55.0, sd)) - 0.5))*jag*uW*0.20 : (n3(vec3(dir*30.0, sd + uTime*6.0)) - 0.5)*uW*0.025;
    float d = r - R - el, ad = abs(d);
    float line = min(1.5, (1.3 + 1.6*step(0.01, jag))/(ad + 0.9));
    float gl = exp(-ad/(uW*0.08))*0.42 + exp(-ad/(uW*0.35))*0.07;
    float sp = pow(n3(vec3(dir*42.0, sd*1.7)), 7.0)*9.0*exp(-max(d, 0.0)/(uW*0.30))*step(0.0, d)*uRing2[i].z;
    vec2 g = floor(vP/2.5); float du = step(0.93, h3(vec3(g, floor(uTime*9.0))))*exp(-ad/(uW*0.075))*0.9;
    col += (mix(uA, uB, clamp(line*0.8, 0.0, 1.0))*line + uA*gl + mix(uA, uB, 0.6)*(sp + du))*al;
  }
  if (uOrb.w > 0.01) {
    vec2 q = vP - uOrb.xy; float r = length(q) + 1e-3, R = uOrb.z; vec2 dir = q/r;
    float st = pow(n3(vec3(dir*7.0, uTime*3.0)), 3.0)*exp(-r/(R*3.2))*2.2;
    float al0 = dot(q, -uOrbDir), along = max(al0, 0.0), pe = abs(q.x*uOrbDir.y - q.y*uOrbDir.x);
    float tail = step(0.0, al0)*exp(-pe/(R*(0.30 + 0.05*along/R)))*exp(-along/(R*7.0));
    col += (vec3(1.0)*exp(-pow(r/(R*0.32), 2.0))*1.3 + uB*exp(-r/(R*0.32))*0.8 + uA*exp(-r/(R*1.1))*0.8 + mix(uA, uB, 0.4)*(st + tail*0.9))*uOrb.w;
  }
  if (uBoom.w > 0.5) {
    vec2 p = vP - uBoom.xy; float r = length(p) + 1e-3; vec2 dir = p/r; float t = uBoom.z, M = max(uRes.x, uRes.y);
    float env = pow(1.0 - t, 1.25)*smoothstep(0.0, 0.05, t);
    float s1 = n3(vec3(dir*15.0, 3.0 + t*1.2)), s2 = n3(vec3(dir*48.0, 8.0 + t*2.0)), s3 = n3(vec3(dir*110.0, 1.0));
    float ray = smoothstep(0.45, 0.78, s1)*0.50 + smoothstep(0.46, 0.74, s2)*0.85 + smoothstep(0.60, 0.88, s3)*0.60;
    float open = smoothstep(0.0, 1.0, (0.12 + t*7.0) - r/M); // tia lan từ tâm ra mép
    col += (uA*(0.10 + ray*1.05) + mix(uA, uB, 0.55)*ray*ray*0.75*(0.25 + exp(-r/(M*0.38))))*env*open;
    col += (uB*exp(-r/(M*0.060)) + vec3(1.0)*exp(-pow(r/(M*0.050*(1.0 + 0.6*sin(t*3.14))), 1.5)))*env*1.35;
  }
  col = clamp(col, 0.0, 4.0);
  gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0));
}`,vj=`
attribute vec4 seed; uniform vec4 uBoom; uniform vec2 uRes; uniform float uPx; varying float vA; varying float vS; varying float vR;
void main(){
  float t = uBoom.z; float M = max(uRes.x, uRes.y);
  float an = seed.x*6.28318; float sp = (0.18 + 0.95*seed.y*seed.y + 0.25*seed.z);
  float e = 1.0 - pow(1.0 - t, 2.4);
  vec2 p = uBoom.xy + vec2(cos(an), sin(an))*M*(0.03 + sp*e*0.85) + vec2(0.0, M*0.22*t*t);
  gl_Position = projectionMatrix*viewMatrix*vec4(p, 6.0, 1.0);
  gl_PointSize = uPx*(5.0 + 30.0*seed.w*seed.w)*(0.55 + 0.9*e);
  vA = 1.0 - smoothstep(0.55, 0.95, t); vS = seed.z; vR = seed.x*20.0 + t*(6.0 + 14.0*seed.y)*(seed.z > 0.5 ? 1.0 : -1.0);
}`,yj=`
uniform vec3 uA; varying float vA; varying float vS; varying float vR;
void main(){
  vec2 q = (gl_PointCoord - 0.5)*2.0; float c = cos(vR), s = sin(vR); q = mat2(c, s, -s, c)*q; q.x *= 1.5 + 0.8*vS;
  float d = max(abs(q.x)*0.9 + abs(q.y)*0.35, abs(q.y)*0.95 + q.x*0.25*(vS - 0.5)); // mảnh đá góc cạnh
  if (d > 0.72) discard;
  float rim = smoothstep(0.50, 0.70, d); vec3 col = mix(vec3(0.015, 0.01, 0.03), uA*0.75, rim*0.6);
  gl_FragColor = vec4(col*vA, vA);
}`,bj=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,xj=`
varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
void main(){ vec3 c = texture2D(t, vUv).rgb*0.2042;
  c += (texture2D(t, vUv + d*1.4076).rgb + texture2D(t, vUv - d*1.4076).rgb)*0.3040*0.9999;
  c += (texture2D(t, vUv + d*3.2941).rgb + texture2D(t, vUv - d*3.2941).rgb)*0.0939; gl_FragColor = vec4(c, 1.0); }`,Sj=`
varying vec2 vUv;
uniform sampler2D tVid; uniform sampler2D tFx; uniform sampler2D tB1; uniform sampler2D tB2;
uniform vec4 uVid; uniform float uMirror; uniform vec2 uRes; uniform vec2 uShake; uniform float uDark; uniform float uW;
uniform vec3 uLight; uniform vec3 uLightCol; uniform float uInk; uniform vec3 uInkCol; uniform vec4 uWarp[4];
vec3 vid(vec2 px){ if (uMirror > 0.5) px.x = uRes.x - px.x; vec2 u = abs(vec2((px.x - uVid.x)/uVid.z, 1.0 - (px.y - uVid.y)/uVid.w)); return texture2D(tVid, 1.0 - abs(1.0 - u)).rgb; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y)*uRes + uShake;
  vec2 fu = vec2(px.x/uRes.x, 1.0 - px.y/uRes.y);
  vec2 q = px;
  for (int i = 0; i < 4; i++) { if (uWarp[i].w < 0.01) continue; // không khí bị sóng bẻ cong
    vec2 d = px - uWarp[i].xy; float r = length(d) + 1e-3; float k = (r - uWarp[i].z)/(uW*0.32); q -= d/r*exp(-k*k)*uWarp[i].w*uW*0.16; }
  vec3 V = vid(q); vec4 fx = texture2D(tFx, fu); vec3 b1 = texture2D(tB1, fu).rgb, b2 = texture2D(tB2, fu).rgb;
  float L = lum(V); vec2 e = vUv - 0.5; float vig = dot(e, e)*1.6;
  vec3 g = mix(V, vec3(L)*vec3(0.88, 0.94, 1.08), uDark*0.5)*(1.0 - min(0.97, uDark*(0.92 + 0.35*vig)));
  float dl = distance(px, uLight.xy)/(uW*(1.15 + 1.2*max(0.0, uLight.z - 1.2))); float li = uLight.z/(1.0 + dl*dl*dl);
  g += V*(mix(uLightCol, vec3(1.0), 0.12)*li*0.95 + b2*0.75);            // ánh sáng phép nhân với màu thật của tay và đồ vật
  g += uLightCol*li*0.02;
  float solid = fx.a*(1.0 - smoothstep(0.05, 0.4, max(fx.r, max(fx.g, fx.b)))); // vật đen (lõi Abyss, mảnh vỡ) phải giữ đen
  vec3 col = g*(1.0 - fx.a) + fx.rgb + (b1*0.42 + b2*0.28)*(1.0 - 0.85*solid);
  if (uInk > 0.01) { // khung va chạm: nét sáng trên nền tối, một lần, không chớp trắng
    vec2 o = vec2(1.6, 0.0);
    float gx = lum(vid(q + o.xy)) - lum(vid(q - o.xy)), gy = lum(vid(q + o.yx)) - lum(vid(q - o.yx));
    float ed = smoothstep(0.035, 0.16, length(vec2(gx, gy)));
    vec2 rd = normalize(px - uLight.xy + 1e-3); float sl = fract(sin(floor(atan(rd.y, rd.x)*46.0)*12.9898)*43758.5453);
    float speed = step(0.90, sl)*smoothstep(uW*1.0, uW*6.0, distance(px, uLight.xy))*0.35;
    vec3 ink = vec3(0.01, 0.0, 0.03) + uInkCol*(ed*0.95 + step(0.62, L)*0.16 + speed) + fx.rgb*0.9;
    col = mix(col, ink, uInk);
  }
  vec3 hi = 0.8 + (1.0 - exp(-(col - 0.8)*4.0))*0.2; col = mix(col, hi, step(0.8, col));
  gl_FragColor = vec4(col, 1.0);
}`,Cj=class e{constructor(){G(this,`charge`,0),G(this,`phase`,`idle`),G(this,`t`,0),G(this,`from`,{x:0,y:0}),G(this,`to`,{x:0,y:0}),G(this,`pal`,[new U(1,1,1),new U(1,1,1)]),G(this,`rings`,[]),G(this,`cues`,[]),G(this,`shake`,0),G(this,`last`,null),G(this,`wave`,0),G(this,`wasFull`,!1)}reset(){this.charge=0,this.phase=`idle`,this.last=null,this.rings=[],this.cues=[],this.shake=0,this.wasFull=!1}get busy(){return this.phase===`launch`||this.phase===`ink`||this.phase===`boom`}ring(e,t,n,r,i={}){this.rings.length>=4&&this.rings.shift(),this.rings.push({x:e,y:t,t:0,dur:r,max:n,a:1,jag:0,seed:Math.random()*50,spike:1,delay:0,...i})}step(t,n,r,i,a,o,s){this.cues=[];let c=Math.max(a,o);for(let e of this.rings)e.delay>0?e.delay-=t:e.t+=t;this.rings=this.rings.filter(e=>e.t<e.dur),this.shake*=Math.exp(-t*5.5),n?(n!==this.last&&(this.last&&this.charge>.3?(this.cues.push(`fusion`),this.ring(r.x,r.y,c*.6,.9,{jag:.6}),this.ring(r.x,r.y,c*.75,1.1,{delay:.12}),this.shake=Math.max(this.shake,.5)):(this.cues.push(`ignite`),this.ring(r.x,r.y,i*3.2,.8)),this.charge=0,this.wave=0,this.wasFull=!1),this.charge=Math.min(1,this.charge+t/e.FILL),this.charge>=1&&!this.wasFull&&(this.wasFull=!0,this.cues.push(`charged`),this.ring(r.x,r.y,c*.7,1,{jag:.25}),this.shake=Math.max(this.shake,.3)),this.wave+=t,this.charge>.25&&this.wave>(this.wasFull?.95:1.35)&&(this.wave=0,this.cues.push(`wave`),this.ring(r.x,r.y,c*(.35+.3*this.charge),1.25,{a:.55+.45*this.charge})),this.busy||(this.phase=`hold`)):this.last&&this.charge>=1&&!this.busy?(this.phase=`launch`,this.t=0,this.from={...r},this.to={x:a*.5+(r.x-a*.5)*.25,y:o*.27},this.charge=0,this.cues.push(`launch`),this.ring(r.x,r.y,i*4,.5,{jag:.2})):this.busy||(this.phase=`idle`,this.charge=Math.max(0,this.charge-t*4)),this.last=n,this.busy&&(this.t+=t,this.phase===`launch`&&this.t>=e.LAUNCH?(this.t=0,this.phase=s?`boom`:`ink`,this.cues.push(s?`boom`:`impact`),s&&this.explode(c)):this.phase===`ink`&&this.t>=e.INK?(this.t=0,this.phase=`boom`,this.cues.push(`boom`),this.explode(c),this.shake=1):this.phase===`boom`&&this.t>=e.BOOM&&(this.phase=n?`hold`:`idle`,this.t=0))}explode(e){this.rings=[],this.ring(this.to.x,this.to.y,e*.72,1.15,{jag:1,spike:.4}),this.ring(this.to.x,this.to.y,e*.95,1.2,{jag:1,spike:.4,delay:.13})}orb(){if(this.phase!==`launch`)return null;let t=this.t/e.LAUNCH,n=t*t*(1.6-.6*t);return{x:this.from.x+(this.to.x-this.from.x)*n,y:this.from.y+(this.to.y-this.from.y)*n,s:.62*(1-.72*n)}}};G(Cj,`LAUNCH`,.5),G(Cj,`INK`,.14),G(Cj,`BOOM`,1.4),G(Cj,`FILL`,2.2);var wj=(e,t)=>new _p({vertexShader:bj,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:0}),Tj=()=>Array.from({length:4},()=>new bs),Ej=class{constructor(e,t){G(this,`dir`,new Cj),G(this,`dark`,0),G(this,`energy`,void 0),G(this,`emat`,void 0),G(this,`debris`,void 0),G(this,`demat`,void 0),G(this,`quadScene`,new ll),G(this,`quadCam`,new Sm(-1,1,1,-1,0,1)),G(this,`quad`,void 0),G(this,`blur`,void 0),G(this,`comp`,void 0),G(this,`rt`,[]),G(this,`tex`,null),G(this,`source`,null),G(this,`srcKey`,``),G(this,`lastFrame`,-1),G(this,`geo`,new cp(2,2)),G(this,`dgeo`,new od),G(this,`w`,1),G(this,`h`,1),G(this,`W`,100),G(this,`light`,new V),G(this,`lightI`,0),G(this,`cover`,null),G(this,`mirrored`,!1),G(this,`core`,0),this.emat=t(new _p({vertexShader:gj,fragmentShader:_j,transparent:!0,depthWrite:!1,depthTest:!1,side:2,uniforms:{uC:{value:new B},uRes:{value:new B(1,1)},uW:{value:100},uI:{value:0},uCharge:{value:0},uTime:{value:0},uReduce:{value:0},uA:{value:new U},uB:{value:new U},uRing:{value:Tj()},uRing2:{value:Tj()},uOrb:{value:new bs},uOrbDir:{value:new B(0,-1)},uBoom:{value:new bs}}})),this.energy=new uf(this.geo,this.emat),this.energy.frustumCulled=!1,this.energy.renderOrder=0,this.energy.visible=!1;let n=new Float32Array(336);for(let e=0;e<n.length;e++)n[e]=Math.random();this.dgeo.setAttribute(`position`,new gu(new Float32Array(252),3)),this.dgeo.setAttribute(`seed`,new gu(n,4)),this.demat=new _p({vertexShader:vj,fragmentShader:yj,transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,uniforms:{uBoom:this.emat.uniforms.uBoom,uRes:this.emat.uniforms.uRes,uA:this.emat.uniforms.uA,uPx:{value:1}}}),this.debris=new Tf(this.dgeo,this.demat),this.debris.frustumCulled=!1,this.debris.renderOrder=6,this.debris.visible=!1,e.add(this.energy,this.debris),this.blur=wj(xj,{t:{value:null},d:{value:new B}}),this.comp=wj(Sj,{tVid:{value:null},tFx:{value:null},tB1:{value:null},tB2:{value:null},uVid:{value:new bs},uMirror:{value:0},uRes:this.emat.uniforms.uRes,uShake:{value:new B},uDark:{value:0},uW:{value:100},uLight:{value:this.light},uLightCol:this.emat.uniforms.uA,uInk:{value:0},uInkCol:this.emat.uniforms.uB,uWarp:{value:Tj()}}),this.quad=new uf(new cp(2,2),this.comp),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSource(e){this.source=e}get active(){return this.dir.phase!==`idle`||this.dark>.012||this.dir.rings.length>0}resize(e,t){this.w=e,this.h=t,this.emat.uniforms.uRes.value.set(e,t),this.energy.position.set(e/2,t/2,0),this.energy.scale.set(e/2,t/2,1),this.freeTargets()}setPalette(e,t,n){this.dir.busy||(this.emat.uniforms.uA.value.lerp(e,n),this.emat.uniforms.uB.value.lerp(t,n))}update(e,t,n,r,i,a,o){let s=this.dir;s.step(e,n,r,i,this.w,this.h,o),i>1&&(this.W=i);let c=this.emat.uniforms,l=s.busy?s.phase===`boom`?.86*(1-(s.t/Cj.BOOM)**3):.9:n?.62+.22*s.charge:0;this.dark+=(l-this.dark)*(1-Math.exp(-e*(l>this.dark?5:7))),c.uTime.value=t,c.uW.value=this.W,c.uReduce.value=+!!o,c.uCharge.value=s.charge,c.uC.value.set(r.x,r.y),c.uI.value=a;for(let e=0;e<4;e++){let t=s.rings[e],n=c.uRing.value[e],r=c.uRing2.value[e],i=this.comp.uniforms.uWarp.value[e];if(!t||t.delay>0){n.w=0,i.w=0;continue}let a=t.t/t.dur,l=t.max*(1-(1-a)**2.1),u=t.a*(1-a)**.9*Math.min(1,a*12);n.set(t.x,t.y,l,u),r.set(t.jag,t.seed,t.spike,0),i.set(t.x,t.y,l,o?0:u*(t.jag>.5?1.3:.8))}let u=s.orb();u?(c.uOrb.value.set(u.x,u.y,this.W*u.s,1),c.uOrbDir.value.set(s.to.x-s.from.x,s.to.y-s.from.y).normalize()):s.phase===`ink`?c.uOrb.value.set(s.to.x,s.to.y,this.W*.2,1):this.core>0&&n?(c.uOrb.value.set(r.x,r.y,this.W*this.core*(1+.9*s.charge),a),c.uOrbDir.value.set(0,-1)):c.uOrb.value.w=0,c.uBoom.value.set(s.to.x,s.to.y,s.phase===`boom`?s.t/Cj.BOOM:0,+(s.phase===`boom`)),this.debris.visible=s.phase===`boom`&&!o,this.energy.visible=this.active;let d=s.phase===`boom`?2.2*(1-s.t/Cj.BOOM)**1.5:0,f=s.busy?u?.8:d:a*(.8+.5*s.charge)*(1+.08*Math.sin(t*11));this.lightI+=(f-this.lightI)*(1-Math.exp(-e*18));let p=u??(s.busy?s.to:r);this.light.set(p.x,p.y,this.lightI);let m=o?0:s.shake*s.shake*13;this.comp.uniforms.uShake.value.set(Math.sin(t*71)*m,Math.cos(t*59+1)*m),this.comp.uniforms.uDark.value=Math.min(.92,this.dark),this.comp.uniforms.uInk.value=+(s.phase===`ink`)}freeTargets(){for(let e of this.rt)e.dispose();this.rt=[]}syncTexture(){let e=this.source;if(!e||!this.cover)return!1;let t=e instanceof HTMLVideoElement,n=t?e.videoWidth:e.width,r=t?e.videoHeight:e.height;if(!n||t&&e.readyState<2)return!1;let i=n+`x`+r;return this.tex&&i===this.srcKey||(this.tex?.dispose(),this.tex=t?new ep(e):new ys(e),this.tex.colorSpace=``,this.tex.minFilter=this.tex.magFilter=dr,this.tex.generateMipmaps=!1,this.srcKey=i,this.lastFrame=-1,this.comp.uniforms.tVid.value=this.tex),!t&&this.lastFrame!==0&&(this.lastFrame=0,this.tex.needsUpdate=!0),!0}render(e,t,n,r){if(!this.syncTexture())return!1;if(!this.rt.length){let e=(e,t=!1)=>new Ss(Math.max(2,Math.round(this.w*e)),Math.max(2,Math.round(this.h*e)),{depthBuffer:t,stencilBuffer:!1,minFilter:dr,magFilter:dr});this.rt=[e(r,!0),e(.28),e(.28),e(.07),e(.07)]}let[i,a,o,s,c]=this.rt;e.setRenderTarget(i),e.clear(),e.render(t,n);let l=(t,n,r,i)=>{this.quad.material=this.blur,this.blur.uniforms.t.value=t.texture,this.blur.uniforms.d.value.set(r/n.width,i/n.height),e.setRenderTarget(n),e.render(this.quadScene,this.quadCam)};l(i,a,1,0),l(a,o,0,1),l(o,a,1.7,0),l(a,o,0,1.7),l(o,s,1,0),l(s,c,0,1),l(c,s,1.8,0),l(s,c,0,1.8);let u=this.comp.uniforms,d=this.cover;return u.tFx.value=i.texture,u.tB1.value=o.texture,u.tB2.value=c.texture,u.uW.value=this.W,u.uVid.value.set(d.ox,d.oy,d.dw,d.dh),u.uMirror.value=+!!this.mirrored,this.quad.material=this.comp,e.setRenderTarget(null),e.render(this.quadScene,this.quadCam),!0}setPx(e){this.demat.uniforms.uPx.value=e}dispose(){this.freeTargets(),this.tex?.dispose(),this.geo.dispose(),this.dgeo.dispose(),this.quad.geometry.dispose();for(let e of[this.emat,this.demat,this.blur,this.comp])e.dispose()}},eM={lite:500,balanced:2500,ultra:1e4},tM=eM.ultra,nM={solaris:0,abyss:1,glacia:2,voltaris:3,ignis:4,aqua:5,sakura:6,portal:7},rM=8,iM=`
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y), f.z); }
`,aM=`
uniform float uTime; uniform float uW; uniform float uPx; uniform float uIntensity; uniform float uReduce;
uniform vec2 uCenter; uniform vec2 uTipA; uniform vec2 uTipB; uniform vec2 uBaseA;
uniform vec2 uTrail[16];
uniform vec4 uWeights; uniform vec4 uWeights2; uniform vec2 uTips[5]; uniform float uPetals; uniform vec3 uTint; uniform float uTintMix;
attribute vec4 seed;
varying vec3 vColor; varying float vAlpha; varying vec2 vPetal; // vPetal: (mức cánh hoa, góc xoay)
float hash(float n){ return fract(sin(n)*43758.5453123); }
mat3 rX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 rY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }

void solaris(out vec3 p, out vec3 c, out float a, out float sz){
  float st = floor(seed.x*3.0);
  float dir = st == 1.0 ? -1.0 : 1.0;
  float r = uW*(0.56 + 0.30*seed.w);
  float ang = seed.y*6.28318 + uTime*dir*(0.9 + 0.7*seed.z)*(1.0 - 0.6*uReduce);
  vec3 q = vec3(cos(ang)*r, sin(ang)*r, sin(ang*3.0 + seed.z*12.0)*uW*0.04);
  if (st == 0.0) q = rZ(0.35)*rX(1.15)*q; else if (st == 1.0) q = rX(0.45)*rY(1.05)*q; else q = rZ(-0.6)*rX(-1.3)*q;
  a = 1.0; sz = 1.0;
  c = mix(vec3(1.0,0.52,0.14), vec3(1.0,0.88,0.62), seed.z);
  if (seed.w > 0.8) {
    float life = fract(uTime*(0.35 + 0.3*seed.z)*(1.0 - 0.6*uReduce) + seed.y*7.0);
    vec2 d = normalize(vec2(seed.y - 0.5, seed.z - 0.5) + 1e-3);
    q = vec3(d*uW*(0.48 + life*0.85), (seed.x - 0.5)*uW*0.4);
    a = (1.0 - life)*0.9; sz = 0.8;
    c = vec3(1.0, 0.45 + 0.3*seed.z, 0.12);
  }
  if (seed.x > 0.94) c = vec3(0.65, 0.42, 1.0);
  p = q;
}
void abyss(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*0.16*(1.0 - 0.5*uReduce));
  float rr = mix(0.86, 0.40, life);
  float r = uW*rr;
  float ang = seed.y*6.28318 + uTime*(0.9/rr)*(1.0 - 0.6*uReduce);
  vec3 q = vec3(cos(ang)*r, sin(ang)*r, (seed.z - 0.5)*uW*0.05);
  q = rZ(0.32)*rX(1.22)*q;
  p = q;
  c = mix(vec3(0.58,0.34,1.0), vec3(1.0,0.80,0.46), smoothstep(0.45, 1.0, life));
  a = smoothstep(0.0, 0.12, life)*(1.0 - smoothstep(0.9, 1.0, life));
  sz = 0.9 + 0.4*life;
}
void glacia(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*0.22*(1.0 - 0.5*uReduce));
  vec2 anchor = seed.x < 0.4 ? uTipA : (seed.x < 0.8 ? uTipB : mix(uTipA, uTipB, 0.5));
  vec2 j = (vec2(hash(seed.y*91.7), hash(seed.y*37.3)) - 0.5)*uW*0.55;
  vec2 pp = anchor + j*(0.4 + 0.6*life) + vec2(0.0, life*uW*0.5);
  p = vec3(pp - uCenter, (seed.z - 0.5)*uW*0.4);
  c = mix(vec3(0.55,0.88,1.0), vec3(0.95,0.99,1.0), seed.z);
  a = (1.0 - life)*smoothstep(0.0, 0.1, life);
  sz = 0.75;
}
void voltaris(out vec3 p, out vec3 c, out float a, out float sz){
  vec2 dir = normalize(uTipA - uBaseA + vec2(1e-3, 0.0));
  vec2 nrm = vec2(-dir.y, dir.x);
  float fr = uReduce > 0.5 ? 0.0 : floor(uTime*13.0);
  vec2 pp; a = 1.0; sz = 0.8;
  if (seed.w < 0.3) {
    float u = seed.x*14.999;
    int i = int(floor(u));
    pp = mix(uTrail[i], uTrail[i + 1], fract(u)) + nrm*(hash(seed.y*13.1 + fr) - 0.5)*uW*0.06;
    a = (1.0 - seed.x)*0.8;
  } else {
    float u = seed.x;
    float len = uW*1.15;
    float g = u*8.0;
    float j0 = hash(floor(g) + fr*7.13) - 0.5;
    float j1 = hash(floor(g) + 1.0 + fr*7.13) - 0.5;
    float off = mix(j0, j1, smoothstep(0.0, 1.0, fract(g)))*uW*0.28*u;
    pp = uTipA + dir*u*len + nrm*off;
    if (seed.z > 0.7) {
      float bs = 0.25 + 0.45*hash(floor(seed.z*5.0) + fr*3.1);
      vec2 bd = normalize(dir + nrm*(seed.z > 0.85 ? 0.9 : -0.9));
      pp = uTipA + dir*bs*len + bd*u*len*0.45 + nrm*off*0.4;
      a = 0.7*(1.0 - u);
    }
    sz = 1.5 - 0.7*u;
  }
  p = vec3(pp - uCenter, 0.0);
  c = mix(vec3(0.35,0.6,1.0), vec3(0.92,0.96,1.0), hash(seed.y*5.3 + fr)*0.7);
  if (seed.y > 0.9) c = vec3(0.75, 0.5, 1.0);
}
// Lửa bốc lên từ cả năm đầu ngón tay
void ignis(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*(0.75 + 0.5*seed.z)*(1.0 - 0.6*uReduce));
  int i = int(floor(min(seed.x, 0.999)*5.0));
  vec2 tip = uTips[i];
  float ga = (seed.y + fract(seed.y*57.3) + fract(seed.y*191.7))/3.0 - 0.5; // dồn về giữa
  float spread = ga*uW*0.62*sin(3.1416*pow(life, 0.55)*0.92 + 0.25);
  float sway = sin(uTime*5.0 + seed.z*6.28 + life*6.0)*uW*0.06*life*(1.0 - uReduce);
  vec2 pp = tip + vec2(spread + sway, uW*0.07 - life*uW*(0.50 + 0.55*seed.z)*(1.0 - 1.2*abs(ga)));
  p = vec3(pp - uCenter, (seed.y - 0.5)*uW*0.3);
  c = life < 0.35 ? mix(vec3(1.0,0.95,0.70), vec3(1.0,0.66,0.16), life/0.35) : mix(vec3(1.0,0.60,0.12), vec3(0.85,0.10,0.03), (life - 0.35)/0.65);
  a = smoothstep(0.0, 0.12, life)*(1.0 - life)*0.6;
  sz = 3.4*(1.0 - 0.7*life);
}
// Dải nước cuộn quanh quả cầu và giọt bắn ra
void aqua(out vec3 p, out vec3 c, out float a, out float sz){
  float sp = 1.0 - 0.6*uReduce;
  if (seed.w < 0.72) {
    float band = seed.x < 0.5 ? 1.0 : -1.0;
    float ang = seed.y*6.28318 + uTime*1.3*band*sp;
    float r = uW*(0.70 + 0.05*sin(ang*3.0 + uTime*2.0*sp) + 0.10*(seed.z - 0.5));
    vec3 q = vec3(cos(ang)*r, sin(ang)*r, sin(ang*2.0 + uTime*sp)*uW*0.10);
    p = band > 0.0 ? rZ(0.5)*rX(1.15)*q : rZ(-0.7)*rX(1.0)*q;
    a = 0.75; sz = 0.95;
  } else {
    float life = fract(seed.y*5.0 + uTime*(0.45 + 0.3*seed.z)*sp);
    float an = seed.x*6.28318;
    vec2 d = vec2(cos(an), sin(an));
    p = vec3(d*uW*(0.5 + 0.65*life) + vec2(0.0, uW*0.75*life*life - uW*0.35*life), (seed.z - 0.5)*uW*0.4);
    a = 1.0 - life; sz = 1.25;
  }
  c = mix(vec3(0.10,0.52,1.0), vec3(0.72,0.97,1.0), seed.z*seed.z);
}
// Cánh hoa bay xoắn quanh bàn tay
void sakura(out vec3 p, out vec3 c, out float a, out float sz, out float petal){
  float sp = 1.0 - 0.65*uReduce;
  petal = seed.x < uPetals ? 1.0 : 0.0;
  float life = fract(seed.w + uTime*0.14*sp);
  float ang = seed.y*6.28318 + life*7.5 + uTime*0.35*sp;
  float r = uW*(0.35 + 0.95*life + 0.22*(seed.z - 0.5));
  p = vec3(cos(ang)*r, sin(ang)*r*0.42 + uW*(0.75 - 1.75*life), sin(ang)*uW*0.75);
  a = smoothstep(0.0, 0.1, life)*(1.0 - smoothstep(0.78, 1.0, life));
  if (petal > 0.5) { sz = 5.4; c = mix(vec3(1.0,0.52,0.70), vec3(1.0,0.78,0.87), seed.z); }
  else { sz = 0.55; a *= 0.55*(0.5 + 0.5*sin(uTime*4.0*sp + seed.y*40.0)); c = vec3(1.0,0.80,0.90); }
}
// Tia lửa bắn theo tiếp tuyến của vành cổng
void portal(out vec3 p, out vec3 c, out float a, out float sz){
  float sp = 1.0 - 0.6*uReduce;
  float life = fract(seed.w + uTime*(0.8 + 0.5*seed.z)*sp);
  float ang = seed.y*6.28318 + uTime*1.6*sp;
  vec2 rad = vec2(cos(ang), sin(ang)), tan1 = vec2(-rad.y, rad.x);
  float R = uW*0.98;
  if (seed.x < 0.45) { p = vec3(rad*R*(1.0 + 0.03*(seed.z - 0.5)), 0.0); a = 0.9; sz = 1.0; }
  else { p = vec3(rad*R + (tan1*0.55 + rad*0.35)*life*uW*(0.35 + 0.5*seed.z) + vec2(0.0, life*life*uW*0.2), 0.0); a = 1.0 - life; sz = 1.0 - 0.5*life; }
  c = mix(vec3(0.20,0.95,0.80), vec3(0.85,1.0,0.95), seed.z*seed.z);
}
#define ADD_FX(w) p += p1*(w); c += c1*(w); a += a1*(w); sz += s1*(w);
void main(){
  float tw = uWeights.x + uWeights.y + uWeights.z + uWeights.w + uWeights2.x + uWeights2.y + uWeights2.z + uWeights2.w;
  vPetal = vec2(0.0);
  vColor = vec3(0.0); vAlpha = 0.0;
  if (tw < 0.002 || uIntensity < 0.002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  vec3 p = vec3(0.0); vec3 c = vec3(0.0); float a = 0.0; float sz = 0.0;
  vec3 p1; vec3 c1; float a1; float s1;
  if (uWeights.x > 0.002) { solaris(p1, c1, a1, s1); p += p1*uWeights.x; c += c1*uWeights.x; a += a1*uWeights.x; sz += s1*uWeights.x; }
  if (uWeights.y > 0.002) { abyss(p1, c1, a1, s1);   p += p1*uWeights.y; c += c1*uWeights.y; a += a1*uWeights.y; sz += s1*uWeights.y; }
  if (uWeights.z > 0.002) { glacia(p1, c1, a1, s1);  p += p1*uWeights.z; c += c1*uWeights.z; a += a1*uWeights.z; sz += s1*uWeights.z; }
  if (uWeights.w > 0.002) { voltaris(p1, c1, a1, s1);p += p1*uWeights.w; c += c1*uWeights.w; a += a1*uWeights.w; sz += s1*uWeights.w; }
  if (uWeights2.x > 0.002) { ignis(p1, c1, a1, s1); ADD_FX(uWeights2.x) }
  if (uWeights2.y > 0.002) { aqua(p1, c1, a1, s1); ADD_FX(uWeights2.y) }
  if (uWeights2.z > 0.002) { float pt; sakura(p1, c1, a1, s1, pt); ADD_FX(uWeights2.z) vPetal = vec2(pt*uWeights2.z/tw, seed.y*6.28 + uTime*(1.0 + 2.0*seed.z)*(1.0 - 0.7*uReduce)); }
  if (uWeights2.w > 0.002) { portal(p1, c1, a1, s1); ADD_FX(uWeights2.w) }
  p /= tw; c /= tw; a /= tw; sz /= tw;
  c = mix(c, uTint, uTintMix);
  vec3 world = vec3(uCenter + p.xy, p.z);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
  float depth = clamp(p.z / uW, -1.0, 1.0);
  gl_PointSize = uPx * max(1.5, (2.2 + seed.z*2.8) * sz * (uW/110.0) * (1.0 + 0.35*depth));
  vColor = c;
  vAlpha = a * uIntensity * min(tw, 1.0) * (0.75 + 0.25*depth) * (vPetal.x > 0.5 ? 1.0 : 0.72);
}`,oM=`
varying vec3 vColor; varying float vAlpha; varying vec2 vPetal;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
  if (vPetal.x > 0.5) { // cánh hoa: hình giọt có khía ở đầu, đục để nổi trên nền sáng
    float cs = cos(vPetal.y), sn = sin(vPetal.y); vec2 q = mat2(cs, sn, -sn, cs)*d*2.0;
    q.x /= 0.55 + 0.45*abs(cos(vPetal.y*0.7)); // nghiêng khi bay
    float w = 0.78*sqrt(max(0.0, 1.0 - q.y*q.y))*(0.72 + 0.35*q.y);
    float notch = smoothstep(0.0, 0.10, abs(q.x) + (0.80 - q.y)*0.8);
    float m = (1.0 - smoothstep(w - 0.10, w, abs(q.x)))*notch*vAlpha;
    if (m < 0.01) discard;
    vec3 c = mix(vColor, vec3(1.0,0.40,0.62), smoothstep(0.1, -0.9, q.y)*0.6)*m; gl_FragColor = vec4(c, m); return; }
 
  float m = pow(1.0 - r*2.0, 1.6); vec3 c = vColor*m*vAlpha; gl_FragColor = vec4(c, max(c.r, max(c.g, c.b))); }`,sM=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,cM=`
uniform float uTime; uniform float uSol; uniform float uAby; uniform float uIntensity; uniform float uLite;
uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
${iM}
void main(){
  vec2 uv = vUv*2.0 - 1.0; float d = length(uv); if (d > 1.0) discard;
  vec3 n = vec3(uv, sqrt(1.0 - d*d));
  float tw = max(uSol + uAby, 1e-4); float ma = uAby/tw;
  float f = n3(n*3.2 + vec3(0.0, 0.0, uTime*0.6));
  if (uLite < 0.5) f = 0.6*f + 0.4*n3(n*7.0 - vec3(uTime*0.4));
  vec3 sol = mix(vec3(1.0,0.42,0.08), vec3(1.0,0.93,0.72), smoothstep(0.35, 0.85, f));
  sol *= 0.55 + 0.6*n.z;
  sol += vec3(0.6,0.35,1.0)*pow(1.0 - n.z, 4.0)*0.6;
  float fr = pow(1.0 - n.z, 2.5);
  vec3 aby = vec3(0.01, 0.0, 0.03) + mix(vec3(0.55,0.3,1.0), vec3(1.0,0.75,0.4), smoothstep(0.6, 1.0, fr))*fr*0.9;
  vec3 col = mix(sol, aby, ma);
  col = mix(col, uTint*(0.4 + 0.8*n.z), uTintMix*(1.0 - ma*0.6));
  float al = uIntensity*min(tw, 1.0);
  gl_FragColor = vec4(col*al, al);
}`,lM=`
uniform float uSol; uniform float uAby; uniform float uIntensity; uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
void main(){
  vec2 uv = (vUv*2.0 - 1.0)*2.4; float d = length(uv); if (d < 1.0 || d > 2.4) discard;
  float tw = max(uSol + uAby, 1e-4); float ma = uAby/tw;
  vec3 glow = mix(vec3(1.0,0.5,0.15), uTint, uTintMix)*exp(-(d - 1.0)*3.2)*0.75;
  float ring = exp(-pow((d - 1.07)*16.0, 2.0));
  vec3 ab = mix(vec3(0.6,0.35,1.0), vec3(1.0,0.78,0.45), 0.5 + 0.5*uv.x/d)*ring*0.9 + vec3(0.35,0.18,0.7)*exp(-(d - 1.0)*5.0)*0.25;
  vec3 col = mix(glow, ab, ma)*uIntensity*min(tw, 1.0);
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}`,uM=`
uniform float uTime; uniform float uAqua; uniform float uPortal; uniform float uIntensity; uniform float uLite;
uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
${iM}
float ring(float d, float r, float w){ return exp(-pow((d - r)/w, 2.0)); }
vec4 water(vec2 uv){
  float R = 0.56*(1.0 + 0.025*sin(atan(uv.y, uv.x)*4.0 + uTime*3.0));
  float d = length(uv)/R; if (d > 1.0) return vec4(0.0);
  vec3 n = vec3(uv/R, sqrt(max(0.0, 1.0 - d*d)));
  float w = n3(n*3.0 + vec3(0.0, uTime*0.7, uTime*0.4));
  if (uLite < 0.5) w = 0.6*w + 0.4*n3(n*6.5 - vec3(uTime*0.8, 0.0, 0.0));
  float caustic = pow(1.0 - abs(2.0*w - 1.0), 5.0);
  float fr = pow(1.0 - n.z, 2.2);
  float sp = pow(max(dot(n, normalize(vec3(-0.45, -0.6, 0.66))), 0.0), 40.0);
  vec3 body = mix(vec3(0.02,0.24,0.62), vec3(0.08,0.62,0.98), 0.5 - 0.5*n.y);
  body = mix(body, uTint*0.8, uTintMix);
  vec3 col = body + vec3(0.55,0.95,1.0)*caustic*0.6 + vec3(0.6,0.95,1.0)*fr*0.8 + vec3(1.0)*sp;
  float al = clamp(0.42 + 0.45*fr + 0.35*caustic + sp, 0.0, 1.0);
  return vec4(col*al, al);
}
vec4 gate(vec2 uv){
  float d = length(uv); if (d > 1.35) return vec4(0.0);
  float an = atan(uv.y, uv.x);
  vec3 key = mix(vec3(0.20,0.95,0.80), uTint, uTintMix);
  vec4 o = vec4(0.0);
  if (d < 0.92) { // không gian phía sau cổng: xoáy sao
    float tw = an + 2.2*(1.0 - d) + uTime*0.5;
    vec2 q = vec2(cos(tw), sin(tw))*d;
    float neb = n3(vec3(q*3.2, uTime*0.25)); if (uLite < 0.5) neb = 0.6*neb + 0.4*n3(vec3(q*7.0, 3.0 - uTime*0.3));
    vec2 g = q*13.0; vec2 id = floor(g); float hs = h3(vec3(id, 7.0));
    float star = hs > 0.80 ? smoothstep(0.20, 0.0, length(fract(g) - 0.5))*(0.6 + 0.4*sin(uTime*3.0 + hs*40.0)) : 0.0;
    vec3 sky = vec3(0.01,0.02,0.07) + mix(vec3(0.16,0.10,0.50), key*0.75, neb)*pow(neb, 2.0)*1.1 + vec3(0.9,1.0,1.0)*star;
    float al = 0.93*(1.0 - smoothstep(0.88, 0.92, d));
    o = vec4(sky*al, al);
  }
  // hai vành quay ngược chiều, vạch khắc là hoa văn tự thiết kế
  float a1 = an + uTime*0.7, a2 = an - uTime*0.45;
  float t1 = step(0.35, fract(a1*24.0/6.28318)), t2 = step(0.5, fract(a2*9.0/6.28318));
  float gl = ring(d, 0.95, 0.022) + ring(d, 1.20, 0.014) + ring(d, 1.025, 0.024)*t1*0.8;
  float cell = fract(a2*9.0/6.28318) - 0.5; float rr = (d - 1.115)/0.05;
  gl += t2*0.0 + (1.0 - smoothstep(0.02, 0.06, abs(abs(cell)*2.2 + abs(rr)*0.5 - 0.42)))*step(abs(rr), 1.0)*0.9;
  gl += exp(-abs(d - 0.97)*9.0)*0.28;
  gl = min(gl, 1.2);
  vec3 lc = mix(key, vec3(0.92,1.0,0.97), clamp(gl - 0.55, 0.0, 1.0));
  o.rgb += lc*gl; o.a = max(o.a, min(gl, 1.0));
  return o;
}
void main(){
  vec2 uv = (vUv*2.0 - 1.0)*1.4;
  vec4 o = vec4(0.0);
  if (uAqua > 0.01) o += water(uv/max(uAqua, 0.2))*uAqua;
  if (uPortal > 0.01) o += gate(uv/max(uPortal, 0.15))*uPortal;
  if (o.a < 0.004) discard;
  gl_FragColor = o*uIntensity;
}`,dM=`varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fM=`
uniform float uAlpha; uniform vec3 uTint; uniform float uTintMix; varying vec3 vN;
void main(){
  vec3 L = normalize(vec3(-0.4, -0.6, 0.7));
  float di = max(dot(vN, L), 0.0); float fr = pow(1.0 - abs(vN.z), 2.0);
  float sp = pow(max(dot(reflect(-L, vN), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  vec3 col = vec3(0.42, 0.78, 1.0)*(0.28 + 0.72*di) + vec3(0.9, 1.0, 1.0)*(fr*0.8 + sp);
  col = mix(col, uTint*(0.4 + 0.7*di) + vec3(sp), uTintMix);
  float al = uAlpha*(0.72 + 0.28*fr);
  gl_FragColor = vec4(col*al, al);
}`;function pM(e){return e.blending=5,e.blendEquation=100,e.blendSrc=201,e.blendDst=201,e.blendSrcAlpha=201,e.blendDstAlpha=205,e}function mM(e=0,t=0){return new B(e,t)}var hM=class{constructor(e,t,n){G(this,`renderer`,void 0),G(this,`scene`,new ll),G(this,`cam`,void 0),G(this,`quality`,void 0),G(this,`reduce`,void 0),G(this,`lost`,!1),G(this,`onLost`,null),G(this,`onAutoDown`,null),G(this,`pts`,void 0),G(this,`pmat`,void 0),G(this,`core`,void 0),G(this,`cmat`,void 0),G(this,`halo`,void 0),G(this,`hmat`,void 0),G(this,`crystals`,[]),G(this,`crmat`,void 0),G(this,`geoms`,[]),G(this,`w`,1),G(this,`h`,1),G(this,`weights`,Array(rM).fill(0)),G(this,`disc`,void 0),G(this,`dmat`,void 0),G(this,`tips`,Array.from({length:5},()=>mM())),G(this,`intensity`,0),G(this,`grow`,0),G(this,`sm`,null),G(this,`trail`,Array.from({length:16},()=>mM())),G(this,`trailT`,0),G(this,`time`,0),G(this,`tint`,new U(1,1,1)),G(this,`tintMix`,0),G(this,`frameTimes`,[]),G(this,`lowSince`,null),G(this,`cine`,void 0),G(this,`onCue`,null),G(this,`parent`,void 0),G(this,`pr`,1),G(this,`bound`,null),this.quality=t,this.reduce=n,this.parent=e,this.renderer=new by({alpha:!0,antialias:!1,powerPreference:`high-performance`,premultipliedAlpha:!0}),this.renderer.setClearColor(0,0);let r=this.renderer.domElement;r.className=`vfx-canvas`,e.appendChild(r),r.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.onLost?.()}),this.cam=new Sm(0,1,0,1,-1e4,1e4);let i=new od,a=new Float32Array(tM*4);for(let e=0;e<a.length;e++)a[e]=Math.random();i.setAttribute(`position`,new gu(new Float32Array(tM*3),3)),i.setAttribute(`seed`,new gu(a,4)),i.boundingSphere=new Cu(new V,1e9),this.geoms.push(i),this.pmat=new _p({vertexShader:aM,fragmentShader:oM,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uTime:{value:0},uW:{value:100},uPx:{value:1},uIntensity:{value:0},uReduce:{value:+!!n},uCenter:{value:mM()},uTipA:{value:mM()},uTipB:{value:mM()},uBaseA:{value:mM()},uTrail:{value:this.trail},uWeights:{value:new bs},uWeights2:{value:new bs},uTips:{value:this.tips},uPetals:{value:.07},uTint:{value:this.tint},uTintMix:{value:0}}}),pM(this.pmat),this.pts=new Tf(i,this.pmat),this.pts.frustumCulled=!1,this.pts.renderOrder=3,this.scene.add(this.pts);let o=new cp(2,2);this.geoms.push(o),this.cmat=new _p({vertexShader:sM,fragmentShader:cM,transparent:!0,depthWrite:!0,side:2,premultipliedAlpha:!0,uniforms:{uTime:{value:0},uSol:{value:0},uAby:{value:0},uIntensity:{value:0},uLite:{value:0},uTint:{value:this.tint},uTintMix:{value:0}}}),this.core=new uf(o,this.cmat),this.core.renderOrder=1,this.core.frustumCulled=!1,this.scene.add(this.core),this.hmat=new _p({vertexShader:sM,fragmentShader:lM,transparent:!0,depthWrite:!1,side:2,uniforms:{uSol:{value:0},uAby:{value:0},uIntensity:{value:0},uTint:{value:this.tint},uTintMix:{value:0}}}),pM(this.hmat),this.halo=new uf(o,this.hmat),this.halo.renderOrder=2,this.halo.frustumCulled=!1,this.scene.add(this.halo),this.dmat=new _p({vertexShader:sM,fragmentShader:uM,transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,uniforms:{uTime:{value:0},uAqua:{value:0},uPortal:{value:0},uIntensity:{value:0},uLite:{value:0},uTint:{value:this.tint},uTintMix:{value:0}}}),this.disc=new uf(o,this.dmat),this.disc.renderOrder=1,this.disc.frustumCulled=!1,this.disc.visible=!1,this.scene.add(this.disc);let s=new sp(1,0);this.geoms.push(s),this.crmat=new _p({vertexShader:dM,fragmentShader:fM,transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,uniforms:{uAlpha:{value:0},uTint:{value:this.tint},uTintMix:{value:0}}});for(let e=0;e<3;e++){let e=new uf(s,this.crmat);e.rotation.order=`ZYX`,e.frustumCulled=!1,e.renderOrder=2,this.crystals.push(e),this.scene.add(e)}this.cine=new Ej(this.scene,pM),this.setQuality(t)}setQuality(e){this.quality=e;let t=window.devicePixelRatio||1,n=e===`lite`?1:e===`balanced`?Math.min(t,1.5):Math.min(t,2);this.renderer.setPixelRatio(n),this.pr=n,this.w>1&&this.resizeTargets(),this.cmat.uniforms.uLite.value=this.dmat.uniforms.uLite.value=+(e===`lite`),this.pts.geometry.setDrawRange(0,eM[e]),this.pmat.uniforms.uPetals.value=Math.min(.24,170/eM[e]),this.lowSince=null,this.frameTimes=[]}get fxScale(){return this.quality===`ultra`?1.5:1}resizeTargets(){this.cine.resize(this.w,this.h)}setCamera(e,t,n){this.cine.setSource(e),this.cine.cover=t,this.cine.mirrored=n}get charge(){return this.cine.dir.charge}get phase(){return this.cine.dir.phase}setReduce(e){this.reduce=e,this.pmat.uniforms.uReduce.value=+!!e}resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!0),this.cam.left=0,this.cam.right=e,this.cam.top=0,this.cam.bottom=t,this.cam.updateProjectionMatrix(),this.resizeTargets(),this.sm=null}clear(){this.cine.dir.reset(),this.cine.dark=0,this.weights.fill(0),this.intensity=0,this.sm=null,this.grow=0}update(e,t,n){this.time+=t*(this.reduce?.6:1);let r=n.view,i=Array(rM).fill(0),a=null;r.active&&(a=n.bind(r.active))&&(i[nM[a.effect]]=1);let o=1-Math.exp(-t/.095);for(let e=0;e<rM;e++)this.weights[e]+=(i[e]-this.weights[e])*o;a&&(this.tint.copy(a.tint),this.tintMix+=(a.tintMix-this.tintMix)*o);let s=r.active&&r.emitting&&a?r.active:null;a&&(this.bound=a);let c=r.active&&r.emitting?r.dimmed?.7:1:0,l=c>this.intensity?t/.24:t/.25;this.intensity=c>this.intensity?Math.min(c,this.intensity+l):Math.max(c,this.intensity-l),!r.active&&this.intensity<=.001&&this.weights.fill(0);let u=n.anchors;if(u){if(this.sm){let e=1-Math.exp(-t*22);this.sm.c.lerp(mM(u.center.x,u.center.y),e),this.sm.a.lerp(mM(u.tipA.x,u.tipA.y),e),this.sm.b.lerp(mM(u.tipB.x,u.tipB.y),e),this.sm.ba.lerp(mM(u.baseA.x,u.baseA.y),e),this.sm.bb.lerp(mM(u.baseB.x,u.baseB.y),e),this.sm.W+=(u.W-this.sm.W)*e,u.tips.forEach((t,n)=>this.tips[n].lerp(mM(t.x,t.y),e))}else{this.sm={c:mM(u.center.x,u.center.y),a:mM(u.tipA.x,u.tipA.y),b:mM(u.tipB.x,u.tipB.y),ba:mM(u.baseA.x,u.baseA.y),bb:mM(u.baseB.x,u.baseB.y),W:u.W};for(let e of this.trail)e.set(u.tipA.x,u.tipA.y);u.tips.forEach((e,t)=>this.tips[t].set(e.x,e.y))}}let d=this.sm;if(this.bound){let[e,n]=hj[this.bound.effect],r=new U(e),i=new U(n);this.bound.tintMix>0&&(r.lerp(this.bound.tint,.8),i.lerp(this.bound.tint,.35)),this.cine.setPalette(r,i,1-Math.exp(-t*9))}let f=d?d.c:{x:this.w/2,y:this.h/2};if(d&&this.bound){let e=this.bound.effect;e===`voltaris`?f=d.a:e===`glacia`?f={x:(d.a.x+d.b.x)/2,y:(d.a.y+d.b.y)/2}:e===`ignis`&&(f={x:this.tips.reduce((e,t)=>e+t.x,0)/5,y:this.tips.reduce((e,t)=>e+t.y,0)/5})}if(this.cine.core=this.bound?.effect===`voltaris`?.16:0,this.cine.update(t,this.time,d?s:null,f,d?d.W:0,this.intensity,this.reduce),this.onCue)for(let e of this.cine.dir.cues)this.onCue(e,this.bound?.effect??null);let p=d?d.W*(1+.45*this.cine.dir.charge):0,m=d!=null&&this.intensity>.003;if(this.pts.visible=m,!d){this.core.visible=this.halo.visible=this.disc.visible=!1;for(let e of this.crystals)e.visible=!1;return}if(this.trailT+=t,this.trailT>.014){this.trailT=0;for(let e=this.trail.length-1;e>0;e--)this.trail[e].copy(this.trail[e-1]);this.trail[0].copy(d.a)}let h=this.pmat.uniforms;h.uTime.value=this.time,h.uW.value=p,h.uIntensity.value=this.intensity,h.uCenter.value.copy(d.c),h.uTipA.value.copy(d.a),h.uTipB.value.copy(d.b),h.uBaseA.value.copy(d.ba),h.uWeights.value.set(this.weights[0],this.weights[1],this.weights[2],this.weights[3]),h.uWeights2.value.set(this.weights[4],this.weights[5],this.weights[6],this.weights[7]),h.uTintMix.value=this.tintMix,this.pmat.blendDst=this.weights[6]>.5?205:201;let g=this.weights[5],_=this.weights[7];if(this.disc.visible=m&&g+_>.02,this.disc.visible){this.disc.position.set(d.c.x,d.c.y,-2),this.disc.scale.set(p*1.4,p*1.4,1);let e=this.dmat.uniforms;e.uTime.value=this.time,e.uAqua.value=g,e.uPortal.value=_,e.uIntensity.value=this.intensity,e.uTintMix.value=this.tintMix}let v=this.weights[0],y=this.weights[1],b=v+y,x=m&&b>.02;if(this.core.visible=this.halo.visible=x,x){let e=p*(.44+y/b*-.06)*Math.min(1,b);this.core.position.set(d.c.x,d.c.y,0),this.core.scale.set(e,e,1),this.halo.position.set(d.c.x,d.c.y,-1),this.halo.scale.set(e*2.4,e*2.4,1);for(let e of[this.cmat,this.hmat])e.uniforms.uSol.value=v,e.uniforms.uAby.value=y,e.uniforms.uIntensity.value=this.intensity,e.uniforms.uTintMix.value=this.tintMix;this.cmat.uniforms.uTime.value=this.time}let S=this.weights[2];this.grow=S>.5&&this.intensity>.3?Math.min(1,this.grow+t/.3):Math.max(0,this.grow-t/.25);let C=m&&S>.02&&this.grow>.01;this.crmat.uniforms.uAlpha.value=this.intensity*S,this.crmat.uniforms.uTintMix.value=this.tintMix;let w=[[d.a,d.ba,1],[d.b,d.bb,1],[d.a.clone().add(d.b).multiplyScalar(.5),d.ba.clone().add(d.bb).multiplyScalar(.5),.6]];for(this.crystals.forEach((e,t)=>{if(e.visible=C,!C)return;let[n,r,i]=w[t],a=n.clone().sub(r),o=Math.atan2(a.y,a.x),s=this.grow*i,c=p*.5*s;e.position.set(n.x+Math.cos(o)*c*.6,n.y+Math.sin(o)*c*.6,p*.2),e.scale.set(Math.max(.01,c),Math.max(.01,p*.15*s),Math.max(.01,p*.15*s)),e.rotation.set(this.time*(this.reduce?.2:.8)+t,0,o)}),this.frameTimes.push(e);this.frameTimes.length>2&&e-this.frameTimes[0]>3e3;)this.frameTimes.shift();let T=this.fps();if(T!=null&&T<26&&!document.hidden){if(this.lowSince==null)this.lowSince=e;else if(e-this.lowSince>3e3&&this.quality!==`lite`){let e=this.quality===`ultra`?`balanced`:`lite`;this.setQuality(e),this.onAutoDown?.(e)}}else this.lowSince=null}fps(){let e=this.frameTimes;if(e.length<20)return null;let t=e[e.length-1]-e[0];return t>0?(e.length-1)*1e3/t:null}render(){if(this.lost)return;if((this.cine.active||this.intensity>.003)&&this.quality!==`lite`&&(this.setPx(this.fxScale),this.cine.render(this.renderer,this.scene,this.cam,this.fxScale))){this.parent.style.background=``;return}this.setPx(this.pr),this.renderer.setRenderTarget(null);let e=this.cine.dark*.72;this.parent.style.background=e>.01?`rgba(3,2,10,${e.toFixed(3)})`:``,this.renderer.render(this.scene,this.cam)}setPx(e){this.pmat.uniforms.uPx.value=e,this.cine.setPx(e)}dispose(){this.onLost=null,this.lost=!0;for(let e of this.geoms)e.dispose();for(let e of[this.pmat,this.cmat,this.hmat,this.crmat,this.dmat])e.dispose();this.cine.dispose(),this.parent.style.background=``,this.renderer.dispose(),this.renderer.forceContextLoss?.(),this.renderer.domElement.remove()}},gM={solaris:98,abyss:55,glacia:196,voltaris:147,ignis:82,aqua:131,sakura:165,portal:73},_M=class{constructor(){G(this,`enabled`,!0),G(this,`ctx`,null),G(this,`out`,void 0),G(this,`noise`,void 0),G(this,`hum`,null),G(this,`onTouch`,()=>{this.enabled&&this.unlock()}),document.addEventListener(`pointerdown`,this.onTouch),navigator.userActivation?.hasBeenActive&&this.onTouch()}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();this.out=t.createGain(),this.out.gain.value=.5,this.out.connect(n).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1}this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}hold(e,t){let n=this.ctx;if(!n)return;if(!e||!this.enabled){if(this.hum){let e=this.hum;this.hum=null,e.g.gain.cancelScheduledValues(n.currentTime),e.g.gain.setTargetAtTime(0,n.currentTime,.06),e.o.forEach(e=>e.stop(n.currentTime+.5))}return}if(!this.hum){let e=n.createBiquadFilter(),t=n.createGain();e.type=`lowpass`,e.Q.value=5,t.gain.value=0;let r=[0,1,2].map(t=>{let r=n.createOscillator();return r.type=t===2?`sine`:`sawtooth`,r.detune.value=[-9,9,0][t],r.connect(e),r.start(),r});e.connect(t).connect(this.out),this.hum={o:r,f:e,g:t}}let r=n.currentTime,i=gM[e]*(1+.5*t);this.hum.o.forEach((e,t)=>e.frequency.setTargetAtTime(t===2?i*2:i,r,.08)),this.hum.f.frequency.setTargetAtTime(160+1500*t*t,r,.1),this.hum.g.gain.setTargetAtTime(.05+.11*t,r,.1)}burst(e){let t=this.ctx,n=t.currentTime+(e.delay??0),r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();r.buffer=this.noise,r.loop=!0,i.type=e.type,i.Q.value=e.q??1,i.frequency.setValueAtTime(e.f0,n),i.frequency.exponentialRampToValueAtTime(e.f1,n+e.dur),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(e.gain,n+Math.min(.03,e.dur*.2)),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i).connect(a).connect(this.out),r.start(n),r.stop(n+e.dur+.05)}tone(e,t,n,r,i=`sine`){let a=this.ctx,o=a.currentTime,s=a.createOscillator(),c=a.createGain();s.type=i,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(c).connect(this.out),s.start(o),s.stop(o+n+.05)}cue(e,t){if(!this.enabled||!this.ctx||this.ctx.state!==`running`)return;let n=gM[t??`solaris`];e===`ignite`?(this.burst({dur:.5,gain:.35,type:`bandpass`,f0:300,f1:2600,q:1.5}),this.tone(n*2,n*4,.35,.18,`triangle`)):e===`wave`?this.burst({dur:.8,gain:.1,type:`bandpass`,f0:1800,f1:260,q:1.2}):e===`charged`?(this.tone(n*4,n*8,.5,.2,`triangle`),this.burst({dur:.35,gain:.25,type:`highpass`,f0:2500,f1:6e3})):e===`fusion`?(this.tone(n*4,n,.7,.3,`sawtooth`),this.burst({dur:.7,gain:.4,type:`lowpass`,f0:3e3,f1:200})):e===`launch`?(this.burst({dur:.55,gain:.45,type:`bandpass`,f0:500,f1:5200,q:2}),this.tone(n*3,n*9,.5,.16,`sawtooth`)):e===`boom`&&(this.tone(150,28,1.3,1),this.burst({dur:1.5,gain:.9,type:`lowpass`,f0:4200,f1:70}),this.burst({dur:.9,gain:.2,type:`highpass`,f0:5e3,f1:1800,delay:.05}))}dispose(){document.removeEventListener(`pointerdown`,this.onTouch),this.ctx?.close().catch(()=>{}),this.ctx=null,this.hum=null}},vM=!1;function yM(e){let t=L(`div`,{class:`stage-layer`}),n=L(`canvas`,{class:`stage-overlay`}),r=L(`div`,{class:`cam-gate`}),i=L(`div`,{class:`stage `+(e.className??``)},t,n,r),a=K.video;i.prepend(a),K.state===`off`&&(K.facing=N.settings.facing);let s=L(`span`,null,``),c=L(`button`,{class:`cam-switch`,"aria-label":o(`switch_camera`),onclick:async()=>{await K.switch()||on(o(`one_camera`))}},_n(`switch`,24),s),l=()=>{var e;r.replaceChildren();let t=lj.state,n=K.state;a.classList.toggle(`mirrored`,K.mirrored),c.hidden=n!==`on`&&n!==`starting`,c.disabled=n!==`on`,s.textContent=o(K.facing===`user`?`cam_front`:`cam_back`),n===`on`&&t===`ready`?r.hidden=!0:(r.hidden=!1,n===`off`||n===`error`?r.append(L(`div`,{class:`gate-card`},L(`p`,{class:`gate-title`},o(`privacy_title`)),L(`p`,{class:`gate-body`},o(`privacy_body`)),n===`error`?L(`p`,{class:`gate-err`,role:`alert`},(e=K.error)?o(`err_`+e):``):null,dn([{value:`user`,label:o(`cam_front`)},{value:`environment`,label:o(`cam_back`)}],K.facing,e=>{K.facing=e},o(`switch_camera`)),L(`button`,{class:`btn-primary`,onclick:()=>u()},_n(`studio`,20),o(n===`error`?`retry`:`enable_camera`)))):n===`starting`?r.append(L(`p`,{class:`gate-status`},o(`cam_starting`))):t===`loading`||t===`idle`?r.append(L(`p`,{class:`gate-status`},o(`model_loading`)),L(`p`,{class:`gate-body dim`},o(`offline_note`))):t===`error`&&r.append(L(`div`,{class:`gate-card`},L(`p`,{class:`gate-err`,role:`alert`},o(`model_error`)),L(`button`,{class:`btn-primary`,onclick:()=>{lj.state=`idle`,lj.init()}},o(`retry`)))))},u=async()=>{lj.init(),await K.start(),K.state===`on`&&(vM=!0)},d=K.on(()=>{l(),e.onCamera?.()}),f=lj.onState(l),p=lj.subscribe(e.onFrame),m=()=>{document.hidden&&K.stop()};return document.addEventListener(`visibilitychange`,m),l(),vM?u():lj.init(),{el:i,overlay:n,layer:t,switchBtn:c,size:()=>({w:i.clientWidth,h:i.clientHeight}),destroy(){d(),f(),p(),document.removeEventListener(`visibilitychange`,m),K.stop(),a.remove()}}}var bM={solaris:`spell_solaris`,abyss:`spell_abyss`,glacia:`spell_glacia`,voltaris:`spell_voltaris`};function xM(e){let t=N.settings,n=ct();if(!n)return e.append(L(`div`,{class:`screen`},L(`header`,{class:`topbar`},L(`a`,{href:`#/home`,class:`icon-btn`,"aria-label":o(`back`)},_n(`back`)),L(`h1`,{class:`topbar-title`},o(`nav_studio`)),L(`span`,{class:`icon-btn ghost`})),L(`main`,{class:`page`},L(`section`,{class:`card`},L(`p`,null,o(`no_model`)),L(`p`,{class:`dim small`},o(`first_hint`)),L(`button`,{class:`btn-primary`,onclick:()=>vn(`lab`)},_n(`lab`,20),o(`cta_first`)))))),()=>{};let r=new mj({graceEnabled:t.grace}),i=!1,a=!1,s=null,c=null,l=null,u=`show_hand`,d=[],f=null,p=[],m=0,h=0,g=0,_=performance.now();lj.resetStats();let v=L(`div`,{class:`spell-name`}),y=L(`div`,{class:`spell-sub`}),b=L(`div`,{class:`state-line`,"aria-live":`off`}),x=L(`span`,{class:`badge`}),S=L(`div`,{class:`studio-band`},L(`div`,{class:`band-row`},L(`div`,null,v,y),x),b),C=L(`div`,{class:`ai-panel`,hidden:!0}),w=L(`div`,{class:`debug mono`,hidden:!t.debug}),T=L(`button`,{class:`pill`,"aria-pressed":`false`,onclick:()=>{i=!i,T.setAttribute(`aria-pressed`,String(i)),T.classList.toggle(`on`,i),C.hidden=!i}},_n(`eye`,18),o(`ai_vision`)),E=L(`button`,{class:`icon-btn glass`,"aria-label":o(`cinema`),onclick:()=>ie(!0)},_n(`film`)),D=L(`button`,{class:`icon-btn glass`,"aria-label":o(`sound`),"aria-pressed":String(t.sound),onclick:()=>{t.sound=!t.sound,ee.enabled=t.sound,Te(),D.setAttribute(`aria-pressed`,String(t.sound)),D.replaceChildren(_n(t.sound?`sound`:`mute`))}},_n(t.sound?`sound`:`mute`)),O=L(`button`,{class:`icon-btn glass cinema-exit`,"aria-label":o(`cinema`),onclick:()=>ie(!1)},_n(`back`)),k=L(`div`,{class:`studio-top`},L(`a`,{href:`#/home`,class:`icon-btn glass`,"aria-label":o(`back`)},_n(`back`)),L(`div`,{class:`row gap8`},D,E)),j=null,ee=new _M;ee.enabled=t.sound;let M=yM({className:`studio-stage`,onFrame:function(e){s=e,r.interval=lj.interval();let t=M.size(),i=mn(K.video,t.w,t.h),a=[];if(e.hands===0)d.length=0,c=null,l=null,f=null,u=`show_hand`,a=r.update(e.done,{hand:!1,label:null});else if(f??(f=e.t),e.lms&&i&&(l=rn(e.lms,i,K.mirrored)),e.issue===`multi`)u=`one_hand`,c=null,a=r.update(e.done,{hand:!0,multi:!0,label:null});else if(e.issue!==`ok`||!e.raw)u=e.issue===`tooFar`?`too_far`:e.issue===`edge`?`at_edge`:`show_hand`,c=null,a=r.update(e.done,{hand:!0,label:null});else if(!n)u=`no_model`;else{for(d.push({t:e.t,raw:e.raw});d.length>3||d.length&&e.t-d[0].t>160;)d.shift();let t=A(d.map(e=>e.raw)),i=dt(n,t);c=i;let o=i&&i.status===`accepted`?i.label:null;u=o?`hold_pose`:i?.reason===`distance`?`too_far_samples`:i?.reason===`tie`?`tie`:`too_few_votes`,a=r.update(e.done,{hand:!0,label:o})}oe(a)},onCamera:()=>(r.reset(),d.length=0,c=null,l=null,f=null,j?.clear(),void 0)});k.lastElementChild.append(M.switchBtn);let te=L(`div`,{class:`screen studio`},M.el,k,L(`div`,{class:`studio-bottom`},L(`div`,{class:`row center`},T),C,S),O,w);if(e.append(te),yt()){let e=L(`div`,{class:`stale-bar`},L(`span`,null,o(`stale`)),L(`button`,{class:`chip small on`,onclick:async()=>{let e=mt({feature:`F3`,k:3,distMult:1});e.ok?(await ht(e.m),on(o(`model_saved`,{v:e.m.name})),window.dispatchEvent(new Event(`aether:rerender`))):on(o(e.reason,{n:3}))}},o(`update_model`)));te.append(e)}let ne=()=>{try{j=new hM(M.layer,t.quality,t.reduceMotion),j.onCue=(e,n)=>{ee.cue(e,n),navigator.vibrate&&!t.reduceMotion&&(e===`charged`?navigator.vibrate([15,40,25]):e===`boom`&&navigator.vibrate([90,40,60]))},j.onLost=()=>{on(o(`webgl_off`))},j.onAutoDown=e=>{on(o(`auto_down`)+` · `+o(`quality_`+e))},re()}catch{j=null,on(o(`webgl_off`))}},re=()=>{let{w:e,h:t}=M.size();j?.resize(e,t),j?.clear()};window.addEventListener(`resize`,re),ne();function ie(e){a=e,te.classList.toggle(`cinema`,e)}let ae=e=>{let t=at(e);return t?{effect:t.effect,tint:new U(t.color),tintMix:t.builtin||t.color.toLowerCase()===ge[t.effect]?0:.6}:null};function oe(e){for(let n of e)n.type===`activate`||n.type===`switch`?(n.type===`activate`?m++:h++,f!=null&&n.type===`activate`&&p.push(n.t-f),sn(ot(n.type===`activate`?n.label:n.to)),navigator.vibrate&&!t.reduceMotion&&navigator.vibrate(12)):n.type===`cut`&&g++}let se=0,ce=performance.now(),le=0,ue=e=>{se=requestAnimationFrame(ue);let t=Math.min(.05,(e-ce)/1e3);ce=e,oe(r.tick(e));let n=r.view(e);if(j&&!j.lost){let r=M.size();j.setCamera(K.state===`on`?K.video:null,mn(K.video,r.w,r.h),K.mirrored),j.update(e,t,{view:n,bind:ae,anchors:n.active?l:null}),j.render();let i=n.active&&n.emitting?at(n.active)?.effect??null:null;ee.hold(i,j.charge)}de(n,e),e-le>120&&(le=e,fe(n))};se=requestAnimationFrame(ue);function de(e,n){let{w:r,h:c}=M.size(),u=pn(M.overlay,r,c);u.clearRect(0,0,r,c);let d=mn(K.video,r,c);if(!d||!s||!lj.isFresh(s,n)||(i&&s.lms&&fn(u,s.lms,d,K.mirrored),!l||a))return;let{center:f,W:p}=l,m=p*.95;u.lineWidth=3;let h=j&&e.emitting?j.charge:0;if(h>.03&&e.active){let e=h>=1,i=Math.min(p*1.5,Math.min(r,c)*.46);u.setLineDash([]);for(let r=0;r<21;r++){let a=r/21<h,o=-Math.PI/2+r/21*Math.PI*2+(t.reduceMotion?0:n/2600);u.globalAlpha=a?1:.25,u.fillStyle=a?`#FFFFFF`:`#F1F4FF`,u.beginPath(),u.arc(f.x+Math.cos(o)*i,f.y+Math.sin(o)*i,e?3.2+Math.sin(n/90+r)*.9:a?2.8:1.8,0,Math.PI*2),u.fill()}u.globalAlpha=1}if(e.pendingLabel&&e.pendingLabel!==e.active)u.strokeStyle=`#965FFF`,u.setLineDash([]),u.beginPath(),u.arc(f.x,f.y,m,-Math.PI/2,-Math.PI/2+Math.PI*2*e.pendingProgress),u.stroke();else if(e.rejecting&&!e.emitting){u.strokeStyle=`rgba(241,244,255,0.75)`,u.setLineDash([6,8]),u.beginPath(),u.arc(f.x,f.y,m,0,Math.PI*2),u.stroke(),u.setLineDash([]),u.font=`600 14px system-ui, sans-serif`,u.textAlign=`center`,u.fillStyle=`rgba(5,7,17,0.7)`;let e=o(`unrecognized`),t=u.measureText(e).width+16;u.fillRect(f.x-t/2,f.y+m+8,t,24),u.fillStyle=`#F1F4FF`,u.fillText(e,f.x,f.y+m+25)}}function fe(e){let r=e.active&&e.emitting?e.active:null,a=r?at(r):null;v.textContent=a?a.name.toUpperCase():`—`,y.textContent=a?a.builtin?o(bM[a.id]):o(`spell_`+a.effect):``;let l=K.state===`on`?!s||s.hands===0?`show_hand`:u:`cam_off`;if(b.textContent=r&&l===`hold_pose`?j&&j.charge>=1?`✦ `+o(`release_tip`):o(`charging`,{n:Math.round((j?.charge??0)*100)}):j&&j.phase!==`idle`&&j.phase!==`hold`?`✦✦✦`:o(l),b.classList.toggle(`full`,!!r&&!!j&&j.charge>=1),n){let e=xt(n.m.id).length>0;x.textContent=`${n.m.name} · ${n.m.calib.status===`calibrated`?e?``:o(`not_tested`):o(`uncalibrated`)}`.replace(/ · $/,``)}else x.textContent=o(`none`);if(i&&n){let e=c,t=(e?.voteTable??[]).slice(0,3).map(([e,t])=>L(`div`,{class:`vote-row`},L(`span`,{class:`vote-name`},ot(e)),L(`span`,{class:`vote-bar`},L(`i`,{style:{width:`${t/n.m.k*100}%`}})),L(`span`,{class:`mono`},`${t}/${n.m.k}`))),i=e?e.status===`accepted`?ot(e.label):`${o(`unrecognized`)} · ${e.reason===`distance`?o(`too_far_samples`):e.reason===`tie`?o(`tie`):o(`too_few_votes`)}`:`—`;C.replaceChildren(L(`div`,{class:`ai-head mono`},`${n.m.name} · ${n.m.feature} · k=${n.m.k} · ≥${n.m.minVotes}`),L(`div`,{class:`ai-grid`},L(`span`,{class:`dim`},o(`instant`)),L(`span`,null,i),L(`span`,{class:`dim`},o(`stable`)),L(`span`,null,r?ot(r):`—`),L(`span`,{class:`dim`},o(`votes`)),L(`span`,{class:`mono`},e?.top?`${e.votes}/${n.m.k} (${ot(e.top)})`:`—`),L(`span`,{class:`dim`},`dist`),L(`span`,{class:`mono`},`${un(e?.meanDist,2)} / ${e?.maxDist==null?n.m.maxDist==null?o(`uncalibrated`):`—`:un(e.maxDist,2)}`),L(`span`,{class:`dim`},o(`infer_ms`)),L(`span`,{class:`mono`},`${un(s?.inferMs,1)} ms · ${un(lj.detectHz(),0)} Hz`)),...t)}t.debug&&(w.hidden=!1,w.textContent=`FPS ${un(j?.fps(),0)} · det ${un(lj.detectHz(),0)}Hz · inf p50 ${un(pe(lj.inferMs),1)} p95 ${un(me(lj.inferMs,.95),1)}ms · ${lj.delegate}/${lj.modelSource} · q=${j?.quality??`none`} · act ${m} sw ${h} cut ${g} · grace ${t.grace?`on`:`off`}`)}return()=>{cancelAnimationFrame(se),window.removeEventListener(`resize`,re);let e=(performance.now()-_)/1e3;e>10&&lj.inferMs.length>20&&Ee({id:Se(`perf`),at:Date.now(),quality:j?.quality??t.quality,delegate:lj.delegate,renderFps:j?.fps()??null,detectHz:lj.detectHz(),inferP50:pe(lj.inferMs),inferP95:me(lj.inferMs,.95),activationMs:p.slice(-50),durationS:Math.round(e),ua:navigator.userAgent}),ee.dispose(),j?.dispose(),M.destroy()}}function SM(e,t,n,r){let i=document.activeElement,a=!1,o=()=>{a||(a=!0,r?.(),c.remove(),document.removeEventListener(`keydown`,s),window.removeEventListener(`hashchange`,o),i?.focus?.())},s=e=>{e.key===`Escape`&&o()},c=L(`div`,{class:`modal`,onclick:e=>{e.target===c&&o()}},L(`div`,{class:`modal-card`,role:`dialog`,"aria-modal":`true`,"aria-label":e},L(`h3`,null,e),...t,L(`div`,{class:`row gap8`},...n(o))));return document.addEventListener(`keydown`,s),window.addEventListener(`hashchange`,o),document.body.append(c),o}var CM=[`ignis`,`aqua`,`sakura`,`portal`],wM=e=>e[0].toUpperCase()+e.slice(1);function TM(e){let t=L(`div`,{class:`fx-preview`},L(`span`,{class:`fx-preview-tag`},o(`preview`))),n=null,r=0,i=0,a=!1;return requestAnimationFrame(()=>{if(a)return;try{n=new hM(t,N.settings.quality===`lite`?`lite`:`balanced`,N.settings.reduceMotion)}catch{return}let o=t.clientWidth,s=t.clientHeight,c=s*.27,l=o/2,u=s*.56;n.resize(o,s);let d=(e,t)=>({x:l+e*c,y:u+t*c}),f=t=>{r=requestAnimationFrame(f);let a=Math.min(.05,(t-(i||t))/1e3);i=t;let{effect:o,color:s}=e(),l=o===`glacia`||o===`voltaris`?.75:o===`ignis`?.55:0,u={center:d(0,0),W:c,tipA:d(-.3,-.75+l),tipB:d(.3,-.8+l),baseA:d(-.15,.2+l),baseB:d(.15,.2+l),tips:[[1.25,.15],[.62,-.35],[0,-.5],[-.62,-.35],[-1.2,.05]].map(([e,t])=>d(e,t+l))};n.update(t,a,{view:{active:o,emitting:!0,dimmed:!1,pendingLabel:null,pendingProgress:0,rejecting:!1},anchors:u,bind:()=>({effect:o,tint:new U(s),tintMix:s.toLowerCase()===ge[o]?0:.6})}),n.render()};r=requestAnimationFrame(f)}),{box:t,destroy:()=>{a=!0,cancelAnimationFrame(r),n?.dispose(),n=null}}}function EM(e,t){let n=e=>!N.classes.some(t=>t.name.toLowerCase()===e),r=e?.effect??CM.find(e=>n(e))??`ignis`,i=L(`input`,{class:`input`,maxlength:`20`,value:e?.name??(n(r)?wM(r):``),placeholder:o(`gesture_name`),"aria-label":o(`gesture_name`)}),a=L(`p`,{class:`warn small`,role:`alert`}),s=L(`input`,{type:`color`,value:e?.color??ge[r],class:`color`,"aria-label":o(`color`)}),c=L(`p`,{class:`pose-hint`}),l=L(`div`,{class:`fx-grid`,role:`radiogroup`,"aria-label":o(`effect_template`)}),u=()=>CM.includes(r)&&i.value.trim().toLowerCase()===r,d=()=>{l.replaceChildren(...he.map(e=>L(`button`,{type:`button`,class:`fx-opt`+(e===r?` on`:``),role:`radio`,"aria-checked":String(e===r),style:{"--c":ge[e]},onclick:()=>f(e)},gn(e,26),L(`span`,null,wM(e)),L(`small`,null,o(`spell_`+e))))),c.textContent=e?``:u()?`${o(`suggest_pose`)}: ${o(`pose_`+r)}`:o(`add_tip`)},f=t=>{let a=!i.value.trim()||he.some(e=>e===i.value.trim().toLowerCase());he.some(e=>ge[e]===s.value.toLowerCase())&&(s.value=ge[t]),r=t,!e&&a&&(i.value=n(t)?wM(t):``),d()};i.addEventListener(`input`,d);let p=TM(()=>({effect:r,color:s.value}));d(),SM(o(e?`edit_gesture`:`add_gesture`),[p.box,l,i,a,c,L(`div`,{class:`row gap8 center-v`},L(`span`,{class:`label-sm`},o(`color`)),s)],n=>[L(`button`,{class:`btn-secondary grow`,onclick:n},o(`cancel`)),L(`button`,{class:`btn-primary grow`,onclick:async()=>{let c=i.value.trim();if(!c){a.textContent=o(`name_empty`),i.focus();return}if(N.classes.some(t=>t.id!==e?.id&&t.name.toLowerCase()===c.toLowerCase())){a.textContent=o(`name_dup`),i.focus();return}let l=e?.id;e?await I(e.id,{name:c,effect:r,color:s.value}):(l=`custom_`+Date.now().toString(36),await tt({id:l,name:c,effect:r,color:s.value,builtin:!1,createdAt:Date.now(),pose:u()?r:void 0})),n(),t(l)}},o(e?`save`:`create`))],p.destroy)}function eN(e,t){let n=N.trials.filter(t=>t.label===e.id).length,r=N.models.filter(t=>t.classes.includes(e.id)).length,i=L(`input`,{type:`checkbox`,id:`del-models`});SM(o(`delete_gesture_q`,{c:e.name}),[L(`p`,null,o(`delete_gesture_body`,{n})),r?L(`label`,{class:`toggle`,for:`del-models`},L(`span`,{class:`small`},o(`delete_models_too`,{n:r})),i):null,e.builtin?L(`p`,{class:`dim small`},o(`restore_tip`)):null],n=>[L(`button`,{class:`btn-secondary grow`,onclick:n},o(`cancel`)),L(`button`,{class:`btn-danger grow flat`,onclick:async()=>{await rt(e.id,i.checked),n(),on(o(`deleted`)),t()}},o(`delete`))])}function tN(e){let t=e.raw.filter((e,t)=>t%3==0),n=e.raw.filter((e,t)=>t%3==1),r=Math.min(...t),i=Math.min(...n),a=Math.max(Math.max(...t)-r,Math.max(...n)-i)||1,o=(60-(Math.max(...t)-r)/a*48)/2,s=(60-(Math.max(...n)-i)/a*48)/2,c=e.facing===`user`,l=t.map((e,t)=>{let l=o+(e-r)/a*48;return[(c?60-l:l).toFixed(1),(s+(n[t]-i)/a*48).toFixed(1)]}),u=L(`span`,{class:`thumb`,"aria-hidden":`true`});return u.innerHTML=`<svg viewBox="0 0 60 60" width="60" height="60"><path d="${an.map(([e,t])=>`M${l[e].join(` `)}L${l[t].join(` `)}`).join(``)}" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[4,8,12,16,20].map(e=>`<circle cx="${l[e][0]}" cy="${l[e][1]}" r="2.4" fill="currentColor"/>`).join(``)}</svg>`,u}var nN=null;function rN(e){nN=e}function iN(e){let{odd:t}=vt(),n=[...N.classes.map(e=>({id:e.id,c:e})),{id:ue,c:null}].map(({id:n,c:r})=>{let i=N.trials.filter(e=>e.label===n);if(!r&&!i.length)return null;let a=i.filter(e=>t.has(e.id)).length,s=i.filter(e=>e.split===`train`).length,c=nN===n,l=r?r.name:o(`unknown_pose`);return L(`div`,{class:`mg`+(c?` open`:``),style:{"--c":r?.color??`#F1F4FF`}},L(`button`,{class:`mg-head`,"aria-expanded":String(c),onclick:()=>{nN=c?null:n,e()}},gn(r?.effect??`unknown`,24),L(`span`,{class:`mg-name`},l),L(`span`,{class:`mono small `+(a?`warn`:`dim`)},(r?o(`samples_n`,{n:s}):o(`samples_n`,{n:i.length}))+(a?` · ⚠ ${a}`:``)),L(`span`,{class:`mg-caret`,"aria-hidden":`true`},c?`▴`:`▾`)),c?L(`div`,{class:`mg-body`},i.length?L(`div`,{class:`samples`},...i.map((n,r)=>{let i=t.get(n.id);return L(`div`,{class:`sample`+(i?` odd`:``)},tN(n),L(`span`,{class:`sample-no mono`},`#${r+1}`),n.split===`train`?null:L(`span`,{class:`sample-tag`},o(`split_`+n.split)),i?L(`span`,{class:`sample-tag warn`},`≈ `+ot(i)):null,L(`button`,{class:`sample-x`,"aria-label":`${o(`delete`)} #${r+1}`,onclick:async()=>{await F(n.id),on(o(`deleted`)),e()}},`✕`))})):L(`p`,{class:`dim small`},o(`no_samples`)),a?L(`p`,{class:`warn small`},o(`odd_tip`)):null,L(`div`,{class:`row gap8 wrap`},i.length?L(`button`,{class:`btn-secondary small`,onclick:()=>function(e,t,n){SM(e,[L(`p`,null,t)],e=>[L(`button`,{class:`btn-secondary grow`,onclick:e},o(`cancel`)),L(`button`,{class:`btn-danger grow flat`,onclick:async()=>{await n(),e(),on(o(`deleted`))}},o(`delete`))])}(o(`clear_samples_q`,{c:l}),o(`clear_samples_body`,{n:i.length}),async()=>{await nt(n),e(n===`__unknown__`?void 0:n)})},o(`clear_samples`)):null,r&&!r.builtin?L(`button`,{class:`btn-secondary small`,onclick:()=>EM(r,()=>e())},o(`edit_gesture`)):null,r?L(`button`,{class:`btn-ghost small`,onclick:()=>eN(r,()=>{nN=null,e()})},o(`delete_gesture`)):null)):null)});return L(`section`,{class:`card manager`,id:`manager`},L(`strong`,null,o(`manage`)),L(`p`,{class:`dim small`},o(`manage_tip`)),...n.filter(e=>!!e),L(`div`,{class:`row gap8 wrap`},L(`button`,{class:`chip add`,onclick:()=>EM(null,t=>e(t))},`+ `+o(`add_gesture`)),N.settings.hidden.length?L(`button`,{class:`chip`,onclick:async()=>{await it(),e()}},o(`restore_builtin`,{c:_e.filter(e=>N.settings.hidden.includes(e.id)).map(e=>e.name).join(`, `)})):null))}var aN=3,oN=e=>e.builtin?o(`pose_`+e.id):e.pose?o(`pose_`+e.pose):o(`coach_own_pose`),$={label:`solaris`,split:`train`,distance:`near`,feature:`F3`,k:3,distMult:1},sN=!1,cN={};function lN(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function uN(e,t){let n=`idle`,r=!0,i=null,a=[],s=[],c=0,l=0,u=[],d=null,f=null,p=``,m=null,h=yM({className:`lab-stage`,onFrame:function(e){if(d=e,e.hands===0?(i??(i=e.t),e.t-i>300&&(r=!0,p===`lower_hand`&&(p=``))):i=null,n===`arming`){if(e.issue===`multi`)return te(`one_hand`);if(e.t-l>Math.max(3e3,10*lj.interval()))return te(e.hands?e.issue===`tooFar`?`too_far`:`hold_pose`:`show_hand`);e.issue===`ok`&&e.lms&&(u.push([e.lms[0].x,e.lms[0].y]),u.length>3&&u.shift(),u.length===3&&Math.hypot(u[2][0]-u[0][0],u[2][1]-u[0][1])<.04&&(n=`collecting`,c=e.t))}else if(n===`collecting`){if(e.hands===0)return te(`show_hand`);if(e.issue===`multi`)return te(`one_hand`);e.issue===`ok`&&e.raw&&(a.push(e.raw),s.push(e.palmFrac));let t=e.t-c;t>=500&&a.length>=5?ne(e,t):t>=Math.max(1500,8*lj.interval())&&te(e.issue===`tooFar`?`too_far`:e.issue===`edge`?`at_edge`:`hold_pose`)}},onCamera:()=>{n=`idle`,a=[],s=[],u=[],d=null,i=null,p=``}}),g=L(`div`,{class:`stage-guide`,"aria-live":`polite`}),_=L(`div`,{class:`cap-ring`}),v=L(`div`,{class:`diag mono`}),y=0,x=L(`button`,{class:`shutter`,onclick:()=>M()});h.el.append(g,_,v,x,h.switchBtn);let S=L(`div`,{class:`lab-panel`}),C=L(`div`,{class:`screen lab`},bn(o(`lab_title`),{back:`home`}),h.el,S,yn(`lab`));if(e.append(C),t.get(`test`)===`1`){let e={perClass:5,unknown:5};try{e={...e,...JSON.parse(sessionStorage.getItem(`aether_test_plan`)||`{}`)}}catch{}(function(e=5,t=5){let n=ct();if(!n){on(o(`no_model`));return}let r=lN([...n.m.classes.flatMap(t=>Array(e).fill(t)),...Array(t).fill(ue)]);m={rec:{id:Se(`ev`),modelId:n.m.id,createdAt:Date.now(),finishedAt:null,device:navigator.userAgent,build:ve,plan:{perClass:e,unknown:t},entries:[]},plan:r,i:0}})(e.perClass,e.unknown)}t.get(`manage`)&&(rN(t.get(`manage`)),at(t.get(`manage`))&&($.label=t.get(`manage`))),E(),t.get(`manage`)&&requestAnimationFrame(()=>document.getElementById(`manager`)?.scrollIntoView({block:`start`}));function w(){return m?m.plan[m.i]:$.label}function T(){return m?`test`:$.split}function E(){$.label!==`__unknown__`&&!at($.label)&&($.label=N.classes[0]?.id??`__unknown__`),S.replaceChildren(...m?[ae()]:[D(),k(),iN(e=>{e&&($.label=e,$.split=`train`),E()}),j()])}function D(){let e=ft(),t=t=>e.get(t)??0,n=N.classes.filter(e=>t(e.id)>=aN),r=N.classes.filter(e=>t(e.id)>0&&t(e.id)<aN),i=n.length>=2,a=yt(),s=at($.label),c=!!s&&$.split===`train`&&t(s.id)<aN,l=i?null:N.classes.find(e=>t(e.id)<aN)??null,u=(e,t,n,r)=>L(`li`,{class:(t?`done`:``)+(n?` cur`:``)},L(`b`,null,t?`✓`:String(e)),r),d=[];c?d.push(L(`p`,{class:`coach-tip`},o(`coach_collect`,{c:`${s.name} ${t(s.id)}/${aN}`,pose:oN(s)}))):l?d.push(L(`button`,{class:`btn-primary`,onclick:()=>{$.label=l.id,$.split=`train`,E()}},o(`coach_next`,{c:l.name}))):i||d.push(L(`button`,{class:`btn-primary`,onclick:()=>EM(null,e=>{$.label=e,$.split=`train`,E()})},`+ `+o(`add_gesture`))),i&&a?d.push(L(`button`,{class:c?`btn-secondary`:`btn-primary`,onclick:O},ct()?o(`coach_update`):o(`coach_train`))):i&&d.push(L(`button`,{class:c?`btn-secondary`:`btn-primary`,onclick:()=>vn(`studio`)},o(`coach_studio`))),r.length&&d.push(L(`p`,{class:`dim small`},o(`coach_partial`,{c:r.map(e=>`${e.name} ${t(e.id)}/${aN}`).join(`, `)})));let{pairs:f,odd:p}=vt();for(let e of f)d.push(L(`p`,{class:`warn small`,role:`alert`},`⚠ `+o(`pair_warn`,{a:ot(e.a),b:ot(e.b)})));return!f.length&&p.size&&d.push(L(`p`,{class:`warn small`},`⚠ `+o(`odd_warn`,{n:p.size}))),(f.length||p.size)&&d.push(L(`button`,{class:`btn-secondary small`,onclick:()=>{let e=f[0]?[f[0].a,f[0].b].find(e=>!at(e)?.builtin)??f[0].b:N.trials.find(e=>p.has(e.id))?.label;e&&rN(e),E(),document.getElementById(`manager`)?.scrollIntoView({behavior:`smooth`,block:`start`})}},o(`manage`))),L(`section`,{class:`card coach`},L(`ol`,{class:`coach-steps three`},u(1,i,!i,`${o(`coach_s1`)} ${Math.min(n.length,2)}/2`),u(2,i&&!a,i&&a,o(`coach_s3`)),u(3,!1,i&&!a,o(`coach_s4`))),...d.filter(e=>!!e))}async function O(){let e=mt({feature:$.feature,k:$.k,distMult:$.distMult});e.ok?(await ht(e.m),on(o(`model_saved`,{v:e.m.name})),vt().pairs.length?E():vn(`studio`)):on(o(e.reason,{n:$.k}))}function k(){let e=L(`div`,{class:`chips`,role:`radiogroup`,"aria-label":o(`choose_class`)},...N.classes.map(e=>L(`button`,{class:`chip class-chip`+($.label===e.id?` on`:``),role:`radio`,"aria-checked":String($.label===e.id),style:{"--c":e.color},onclick:()=>{$.label=e.id,E()}},gn(e.effect,18),e.name,L(`span`,{class:`chip-n mono`+((ft().get(e.id)??0)>=aN?` ok`:``)},String(ft().get(e.id)??0)))),L(`button`,{class:`chip class-chip`+($.label===`__unknown__`?` on`:``),onclick:()=>{$.label=ue,$.split===`train`&&($.split=`validation`),E()}},gn(`unknown`,18),o(`unknown_pose`)),L(`button`,{class:`chip add`,onclick:()=>EM(null,e=>{$.label=e,$.split=`train`,E()})},`+ `+o(`add_gesture`))),t=at($.label),n=$.label===`__unknown__`?o(`unknown_hint`):t?oN(t):``,r=Object.entries(cN).filter(([,e])=>e>0).map(([e,t])=>`${o(e)} ${t}`).join(` · `);return L(`section`,{class:`card`},L(`div`,{class:`label-sm`},o(`choose_class`)),e,L(`p`,{class:`pose-hint`},n),$.split===`train`?null:L(`p`,{class:`small`},`${o(`split`)}: ${o(`split_`+$.split)}`),L(`div`,{class:`row gap8`},L(`button`,{class:`btn-primary grow`,id:`collect-btn`,onclick:M,disabled:$.split===`train`&&$.label===`__unknown__`},_n(`lab`,20),o(`collect`)),L(`button`,{class:`btn-secondary`,onclick:re,disabled:!f},o(`undo_last`))),r?L(`p`,{class:`dim small`},`${o(`rejected_trials`)}: ${r}`):null)}function j(){let e=L(`details`,{class:`card adv`,open:sN||$.split!==`train`,ontoggle:()=>{sN=e.open}},L(`summary`,null,o(`advanced`)),L(`div`,{class:`row wrap gap12`},L(`div`,null,L(`div`,{class:`label-sm`},o(`split`)),dn([{value:`train`,label:o(`split_train`)},{value:`validation`,label:o(`split_validation`)},{value:`test`,label:o(`split_test`)}],$.split,e=>{$.split=e,e===`train`&&$.label===`__unknown__`&&($.label=N.classes[0]?.id??`__unknown__`),E()},o(`split`))),L(`div`,null,L(`div`,{class:`label-sm`},o(`distance`)),dn([{value:`near`,label:o(`near`)},{value:`far`,label:o(`far`)}],$.distance,e=>{$.distance=e},o(`distance`)))),L(`div`,{class:`row gap8 session-row`},L(`span`,{class:`mono dim`},`${o(`session`)} ${N.settings.currentSession} · ${N.settings.participant}`),L(`button`,{class:`chip small`,onclick:async()=>{N.settings.sessionCounter++,N.settings.currentSession=we(N.settings.sessionCounter),await Te(),E(),on(N.settings.currentSession)}},o(`new_session`))),ee(),ie());return e}function ee(){let e=[...N.classes.map(e=>e.id),ue],t=(e,t)=>N.trials.filter(n=>n.label===e&&n.split===t).length;return L(`table`,{class:`counts mono`},L(`thead`,null,L(`tr`,null,L(`th`,null,``),L(`th`,null,o(`split_train`)),L(`th`,null,o(`split_validation`)),L(`th`,null,o(`split_test`)))),L(`tbody`,null,...e.map(e=>L(`tr`,{class:e===$.label?`on`:``},L(`th`,null,e===`__unknown__`?o(`unknown_pose`):ot(e)),L(`td`,null,String(t(e,`train`))),L(`td`,null,String(t(e,`validation`))),L(`td`,null,String(t(e,`test`)))))))}function M(){K.state!==`on`||lj.state!==`ready`?on(o(`cam_off`)):r?(n=`arming`,l=performance.now(),u=[],a=[],s=[],p=`hold_pose`):(on(o(`lower_hand`)),p=`lower_hand`)}function te(e){cN[e]=(cN[e]??0)+1,n=`idle`,p=e,on(o(e)),m||E()}async function ne(e,t){n=`idle`,r=!1;let i=A(a),c=A(s.map(e=>[e]))[0],l=w(),u={id:Se(`tr`),createdAt:Date.now(),session:N.settings.currentSession,split:T(),label:l,participant:N.settings.participant,hand:e.handedness,facing:K.facing,distance:$.distance,lighting:`normal`,raw:i,validFrames:a.length,durationMs:Math.round(t),palmFrac:c,srcW:e.srcW,srcH:e.srcH,detector:ye,build:ve,source:m?`test`:`lab`};if(m){let e=ct(),t=dt(e,i);if(u.evalId=m.rec.id,m.rec.entries.push({trialId:u.id,trueLabel:l,predicted:t&&t.status===`accepted`?t.label:null,reason:t?t.reason:`invalid`,votes:t?.votes??0,k:e.m.k,meanDist:t?.meanDist??null}),m.i++,m.i>=m.plan.length&&(m.rec.finishedAt=Date.now()),await et(u),await bt(m.rec),m.rec.finishedAt){on(o(`test_done`));let t=e.m.id;m=null,vn(`analytics`,`model=`+t);return}}else await et(u),f=u.id;p=`lower_hand`,sn(o(`saved_trial`));let d=m?void 0:vt().odd.get(u.id);on(d?o(`trial_odd`,{a:ot(d),b:ot(l)}):o(`saved_trial`),d?4500:2200),E()}async function re(){f&&(await F(f),f=null,E())}function ie(){let e=ft(),t=ct(),n=[3,5,7],r=[...e.entries()].filter(([,e])=>e>=$.k).length<2?e.size<2?o(`need_classes`):o(`need_more`,{n:$.k}):``,i=L(`select`,{class:`select`,"aria-label":o(`feature_label`),onchange:e=>{$.feature=e.target.value}},...b.map(e=>L(`option`,{value:e,selected:e===$.feature},e))),a=L(`select`,{class:`select`,"aria-label":o(`k_label`),onchange:e=>{$.k=+e.target.value,E()}},...n.map(e=>L(`option`,{value:String(e),selected:e===$.k},`k=${e}`))),s=L(`select`,{class:`select`,"aria-label":o(`dist_mult`),onchange:e=>{let t=e.target.value;$.distMult=t===`off`?null:+t}},...[`off`,`0.75`,`1`,`1.25`,`1.5`,`2`].map(e=>L(`option`,{value:e,selected:($.distMult==null?`off`:String($.distMult))===e},e===`off`?o(`off`):`×`+e))),c=L(`div`,{class:`model-result`}),l=async()=>{let e=mt({feature:$.feature,k:$.k,distMult:$.distMult});e.ok?(await ht(e.m),on(o(`model_saved`,{v:e.m.name})),E(),S.querySelector(`.model-result`)?.replaceChildren(L(`p`,null,`${e.m.name} · ${e.m.feature} · k=${e.m.k} · ${e.m.classes.map(e=>ot(e)).join(`, `)}`),L(`p`,{class:e.m.calib.status===`calibrated`?`ok`:`warn`},`${o(`calib_status`)}: ${e.m.calib.status===`calibrated`?o(`calibrated`):o(`uncalibrated`)}`),L(`p`,{class:`badge-inline`},o(`not_tested`)))):on(o(e.reason,{n:$.k}))};return L(`div`,{class:`adv-model`},L(`div`,{class:`row space`},L(`strong`,null,o(`update_model`)),L(`span`,{class:`mono dim`},t?`${o(`active`)}: ${t.m.name}`:o(`none`))),L(`div`,{class:`row gap8 wrap`},i,a,s),L(`p`,{class:`dim small`},[...e.entries()].map(([e,t])=>o(`trials_of`,{c:ot(e),n:t})).join(` · `)||o(`first_hint`)),r?L(`p`,{class:`warn small`},r):null,L(`div`,{class:`row gap8`},L(`button`,{class:`btn-primary grow`,onclick:l,disabled:!!r},o(`update_model`)),t?.m.parent?L(`button`,{class:`btn-secondary`,onclick:async()=>{await gt(t.m.parent),E(),on(o(`active`)+`: `+(N.models.find(e=>e.id===t.m.parent)?.name??``))}},o(`back_to_original`)):null),c)}function ae(){let e=m,t=e.plan[e.i],n=at(t);return L(`section`,{class:`card test-card`},L(`div`,{class:`row space`},L(`strong`,null,o(`test_running`)),L(`span`,{class:`mono`},o(`test_progress`,{i:e.i+1,n:e.plan.length}))),L(`p`,{class:`dim`},`${ct()?.m.name} · ${o(`test_prompt`)}`),L(`div`,{class:`test-target`},gn(n?.effect??`unknown`,40),L(`span`,null,t===`__unknown__`?o(`unknown_pose`):ot(t))),L(`p`,{class:`pose-hint`},t===`__unknown__`?o(`unknown_hint`):n?oN(n):``),L(`div`,{class:`row gap8`},L(`div`,null,L(`div`,{class:`label-sm`},o(`distance`)),dn([{value:`near`,label:o(`near`)},{value:`far`,label:o(`far`)}],$.distance,e=>{$.distance=e}))),L(`div`,{class:`row gap8`},L(`button`,{class:`btn-primary grow`,onclick:M},_n(`lab`,20),o(`collect`)),L(`button`,{class:`btn-secondary`,onclick:async()=>{e.rec.finishedAt=Date.now(),await bt(e.rec);let t=e.rec.modelId;m=null,vn(`analytics`,`model=`+t)}},o(`finish_early`))))}let oe=0,se=()=>{oe=requestAnimationFrame(se);let{w:e,h:t}=h.size(),i=pn(h.overlay,e,t);i.clearRect(0,0,e,t);let a=mn(K.video,e,t),s=d,l=performance.now(),u=lj.isFresh(s,l);if(l-y>300){y=l;let e=K.state===`on`&&lj.state===`ready`;v.hidden=!e,x.hidden=!e,x.disabled=n!==`idle`;let t=w(),r=T(),i=m?o(`collect`):`${o(`collect`)} · ${N.trials.filter(e=>e.label===t&&e.split===r).length}`;x.textContent!==i&&(x.textContent=i),e&&(v.textContent=lj.lastError?`⚠ ${lj.lastError}`:`${lj.delegate} · ${u?Math.round(lj.detectHz()??0):0} Hz · ${Math.round(s?.inferMs??0)} ms · ${o(`hand`)} ${u?s.hands:`–`}`)}a&&u&&s.lms&&fn(i,s.lms,a,K.mirrored,n===`collecting`?`#46EAB0`:`#52E5FF`);let f=``;K.state===`on`&&lj.state===`ready`&&(f=n===`arming`?o(`hold_pose`):n===`collecting`?o(`collecting`):u?s.hands===0?r&&m?`${o(`test_prompt`)} ${w()===`__unknown__`?o(`unknown_pose`):ot(w())}`:o(`show_hand`):s.issue===`multi`?o(`one_hand`):s.issue===`tooFar`?o(`too_far`):s.issue===`edge`?o(`at_edge`):r?p===`lower_hand`?o(`lower_hand`):`${w()===`__unknown__`?o(`unknown_pose`):ot(w())} · ${o(`collect`)}`:o(`lower_hand`):o(`detecting`)),g.textContent!==f&&(g.textContent=f);let b=n===`collecting`&&s?Math.min(1,(s.t-c)/500):0;_.style.setProperty(`--p`,String(b)),_.hidden=n!==`collecting`};return oe=requestAnimationFrame(se),()=>{cancelAnimationFrame(oe),m&&m.rec.entries.length&&(m.rec.finishedAt=Date.now(),bt(m.rec)),h.destroy(),xe()}}var dN={solaris:`spell_solaris`,abyss:`spell_abyss`,glacia:`spell_glacia`,voltaris:`spell_voltaris`},fN={solaris:`pose_solaris`,abyss:`pose_abyss`,glacia:`pose_glacia`,voltaris:`pose_voltaris`};function pN(e){let t=ct(),n=()=>window.dispatchEvent(new Event(`aether:rerender`)),r=e=>N.trials.filter(t=>t.label===e&&t.split===`train`).length,i=N.classes.map(e=>L(`article`,{class:`spell-card`,style:{"--c":e.color}},L(`div`,{class:`spell-sigil`},gn(e.effect,34)),L(`div`,{class:`spell-body`},L(`h3`,null,e.name,L(`span`,{class:`zh`},e.builtin?` · `+o(dN[e.id]):``)),L(`p`,{class:`dim`},e.builtin?o(fN[e.id]):e.pose?o(`pose_`+e.pose):`${o(`effect_template`)}: ${o(`spell_`+e.effect)}`),L(`p`,{class:`mono small`},o(`samples_n`,{n:r(e.id)})+(t?t.m.classes.includes(e.id)?` · ${t.m.name}`:` · ${o(`not_tested`)}`:``)),L(`div`,{class:`row gap8`},L(`button`,{class:`btn-secondary small`,onclick:()=>vn(t&&t.m.classes.includes(e.id)?`studio`:`lab`)},o(`try_spell`)),L(`button`,{class:`btn-secondary small`,onclick:()=>vn(`lab`,`manage=`+encodeURIComponent(e.id))},o(`manage_short`)),L(`button`,{class:`btn-ghost small`,onclick:()=>eN(e,n)},o(`delete`))))));return e.append(L(`div`,{class:`screen`},bn(o(`nav_grimoire`)),L(`main`,{class:`page`},...i,L(`button`,{class:`btn-secondary`,onclick:()=>EM(null,e=>vn(`lab`,`manage=`+e))},`+ `+o(`add_gesture`))),yn(`grimoire`))),()=>{}}function mN(e){let t=e=>e===`__reject__`?o(`reject_col`):ot(e,!0);return L(`div`,{class:`table-wrap`},L(`table`,{class:`confusion mono`},L(`thead`,null,L(`tr`,null,L(`th`,{class:`corner`},`${o(`true_label`)}＼${o(`predicted`)}`),...e.cols.map(e=>L(`th`,null,t(e))))),L(`tbody`,null,...e.rows.map((n,r)=>L(`tr`,null,L(`th`,null,n===`__unknown__`?o(`unknown_pose`):ot(n)),...e.matrix[r].map((r,i)=>L(`td`,{class:(e.cols[i]===n?`diag`:r>0?`off`:``)+(r===0?` zero`:``),tabindex:`0`,onclick:()=>on(`${o(`true_label`)} ${n===`__unknown__`?o(`unknown_pose`):ot(n)} → ${t(e.cols[i])}: ${r}`)},String(r))))))))}function hN(e){let t=(e,t,n)=>L(`div`,{class:`tile`},L(`div`,{class:`tile-label`},e),L(`div`,{class:`tile-val mono`},t),L(`div`,{class:`tile-sub mono`},n));return L(`div`,{class:`tiles`},t(o(`accuracy`),ln(e.accuracy),`${e.correct}/${e.knownN}`),t(o(`macro_f1`),ln(e.macroF1),`${e.classesWithData}/${e.classes.length}${e.partial?` ⚠`:``}`),t(o(`unknown_accept`),ln(e.unknownAcceptRate),`${e.unknownAccepted}/${e.unknownN}`),t(o(`known_reject`),ln(e.knownRejectRate),`${e.knownRejected}/${e.knownN}`))}var gN={split:`validation`,distMult:1};function _N(e,t){let n=ct(),r=t.get(`model`)??n?.m.id??N.models.at(-1)?.id??null,i=L(`main`,{class:`page`});e.append(L(`div`,{class:`screen`},bn(o(`analytics_title`)),i,yn(`analytics`)));let a=()=>{i.replaceChildren();let e=N.models.find(e=>e.id===r)??null;e?i.append(s(e),c(e)):i.append(L(`section`,{class:`card`},L(`p`,null,o(`no_model`)),L(`button`,{class:`btn-primary`,onclick:()=>vn(`lab`)},o(`cta_first`)))),i.append(l(),u(),d(),f())},s=e=>L(`section`,{class:`card`},L(`div`,{class:`row space`},L(`select`,{class:`select`,"aria-label":o(`version`),onchange:e=>{r=e.target.value,a()}},...[...N.models].reverse().map(t=>L(`option`,{value:t.id,selected:t.id===e.id},`${t.name}${t.id===N.settings.activeModelId?` ●`:``} · ${new Date(t.createdAt).toLocaleString()}`))),e.id===N.settings.activeModelId?L(`span`,{class:`badge ok`},o(`active`)):L(`button`,{class:`btn-secondary small`,onclick:async()=>{await gt(e.id),on(o(`active`)+`: `+e.name),a()}},o(`set_active`))),L(`div`,{class:`kv mono`},L(`span`,null,o(`feature_label`)),L(`span`,null,`${e.feature} · k=${e.k} · ≥${e.minVotes} (${Math.round(e.voteRatio*100)}%)`),L(`span`,null,o(`stat_classes`)),L(`span`,null,e.classes.map(t=>`${ot(t)}(${e.samples.filter(e=>e.label===t).length})`).join(` `)),L(`span`,null,o(`calib_status`)),L(`span`,null,e.calib.status===`calibrated`?`${o(`calibrated`)} · spread=${un(e.calib.p95,2)} · gap=${un(e.calib.floor,2)} · n=${e.calib.n}`:`${o(`uncalibrated`)} (${e.calib.why??``})`),L(`span`,null,`maxDist`),L(`span`,null,e.limits?`${e.classes.map(t=>`${ot(t)} ${un(e.limits[t],2)}`).join(` · `)} (×${e.distMult})`:e.maxDist==null?o(`off`):un(e.maxDist,3)),L(`span`,null,o(`build`)),L(`span`,null,`${e.build} · ${e.detector}`))),c=e=>{let t=xt(e.id),n=t.at(-1),r=L(`input`,{class:`input num`,type:`number`,min:`1`,max:`20`,value:`5`,"aria-label":o(`test_per_class`)}),i=L(`input`,{class:`input num`,type:`number`,min:`0`,max:`30`,value:`5`,"aria-label":o(`test_unknown_n`)}),a=L(`button`,{class:`btn-primary`,onclick:async()=>{e.id!==N.settings.activeModelId&&await gt(e.id),sessionStorage.setItem(`aether_test_plan`,JSON.stringify({perClass:+r.value||5,unknown:+i.value||0})),vn(`lab`,`test=1`)}},o(`start_test`)),s=[];if(!n)s.push(L(`p`,{class:`dim`},o(`no_eval`)));else{let r=St(n,e);s.push(L(`p`,{class:`mono small dim`},`${new Date(n.createdAt).toLocaleString()} · n=${n.entries.length}${n.finishedAt?``:` …`} · ${t.length>1?`#${t.length}`:``}`),hN(r),L(`div`,{class:`label-sm`},o(`confusion`)),mN(r))}return L(`section`,{class:`card`},L(`div`,{class:`row space`},L(`strong`,null,`${o(`split_test`)} · ${e.name}`),n?null:L(`span`,{class:`badge`},o(`not_tested`))),...s,L(`div`,{class:`row gap8 wrap center-v`},L(`label`,{class:`small`},o(`test_per_class`)),r,L(`label`,{class:`small`},o(`test_unknown_n`)),i,a))},l=()=>{let e=L(`div`,{class:`table-wrap`}),t=()=>{let t=[];for(let e of b)for(let n of[3,5,7]){let r=Ct(e,n,gN.distMult,gN.split);if(!r)continue;let i=Ct(e,n,gN.distMult,gN.split,`near`),a=Ct(e,n,gN.distMult,gN.split,`far`),o=r.metrics;t.push(L(`tr`,{class:e===`F3`?`hl`:``},L(`th`,null,`${e} k${n}`),L(`td`,null,`${ln(o.accuracy,0)}`,L(`small`,null,` ${o.correct}/${o.knownN}`)),L(`td`,null,ln(o.macroF1,0)),L(`td`,null,ln(i?.metrics.accuracy??null,0),L(`small`,null,` /${i?.metrics.knownN??0}`)),L(`td`,null,ln(a?.metrics.accuracy??null,0),L(`small`,null,` /${a?.metrics.knownN??0}`)),L(`td`,null,ln(o.unknownAcceptRate,0),L(`small`,null,` ${o.unknownAccepted}/${o.unknownN}`)),L(`td`,null,ln(o.knownRejectRate,0)),L(`td`,null,r.calib.status===`calibrated`?`✓`:`—`)))}e.replaceChildren(t.length?L(`table`,{class:`exp mono`},L(`thead`,null,L(`tr`,null,...[``,o(`accuracy`),`F1`,o(`near`),o(`far`),o(`unknown_pose`),o(`reject_col`),`cal`].map(e=>L(`th`,null,e)))),L(`tbody`,null,...t)):L(`p`,{class:`dim`},o(`not_enough_data`)))},n=L(`section`,{class:`card`},L(`strong`,null,o(`experiments`)),L(`p`,{class:`dim small`},o(`exp_note`)),L(`div`,{class:`row gap12 wrap`},L(`div`,null,L(`div`,{class:`label-sm`},o(`eval_on`)),dn([{value:`validation`,label:o(`split_validation`)},{value:`test`,label:o(`split_test`)}],gN.split,e=>{gN.split=e,t()})),L(`div`,null,L(`div`,{class:`label-sm`},o(`dist_mult`)),dn([{value:`off`,label:o(`off`)},{value:`1`,label:`×1`},{value:`1.5`,label:`×1.5`},{value:`2`,label:`×2`}],gN.distMult==null?`off`:String(gN.distMult),e=>{gN.distMult=e===`off`?null:+e,t()}))),e);return t(),n},u=()=>L(`section`,{class:`card`},L(`strong`,null,o(`versions`)),L(`ul`,{class:`versions`},...[...N.models].reverse().map(e=>{let t=xt(e.id).at(-1);return L(`li`,{class:e.id===N.settings.activeModelId?`on`:``},L(`button`,{class:`link`,onclick:()=>{r=e.id,a(),window.scrollTo(0,0)}},e.name),L(`span`,{class:`mono small`},` ${e.feature} k=${e.k} · ${e.classes.length} ${o(`stat_classes`)} · ${e.samples.length} · `),L(`span`,{class:`mono small`},t?`${o(`accuracy`)} ${ln(St(t,e).accuracy)}`:o(`not_tested`)))}))),d=()=>L(`section`,{class:`card`},L(`strong`,null,o(`perf`)),L(`p`,{class:`dim small`},o(`perf_note`)),N.perf.length?L(`div`,{class:`table-wrap`},L(`table`,{class:`mono small`},L(`thead`,null,L(`tr`,null,...[``,`q`,o(`render_fps`),o(`detect_hz`),`p50`,`p95`,o(`activation_ms`),`s`].map(e=>L(`th`,null,e)))),L(`tbody`,null,...[...N.perf].reverse().slice(0,12).map(e=>{let t=e.activationMs.length?[...e.activationMs].sort((e,t)=>e-t)[Math.floor(e.activationMs.length/2)]:null;return L(`tr`,null,L(`td`,null,new Date(e.at).toLocaleTimeString()),L(`td`,null,e.quality[0].toUpperCase()+`/`+e.delegate),L(`td`,null,un(e.renderFps,0)),L(`td`,null,un(e.detectHz,0)),L(`td`,null,un(e.inferP50,1)),L(`td`,null,un(e.inferP95,1)),L(`td`,null,t==null?`—`:`${un(t,0)} (${e.activationMs.length})`),L(`td`,null,String(e.durationS)))})))):L(`p`,{class:`dim`},`—`)),f=()=>{let e=L(`input`,{type:`file`,accept:`application/json,.json`,hidden:!0,onchange:async e=>{let t=e.target.files?.[0];if(t)try{let e=await Tt(await t.text());on(`+${e.trials} / ${e.models} / ${e.evals}`),a()}catch{on(`JSON ✕`)}}}),t=new Date().toISOString().slice(0,16).replace(/[:T]/g,`-`);return L(`section`,{class:`card`},L(`strong`,null,o(`storage`)),L(`div`,{class:`row gap8 wrap`},L(`button`,{class:`btn-secondary small`,onclick:()=>cn(`aether_backup_${t}.json`,JSON.stringify({format:`aether-w15-backup`,version:1,exportedAt:new Date().toISOString(),build:ve,note:`Contains hand landmark features (no images).`,classes:N.classes.filter(e=>!e.builtin),trials:N.trials,models:N.models,evals:N.evals,perf:N.perf},null,0),`application/json`)},o(`export_json`)),L(`button`,{class:`btn-secondary small`,onclick:()=>cn(`aether_trials_${t}.csv`,`﻿`+en(),`text/csv`)},o(`export_csv`)),L(`button`,{class:`btn-secondary small`,onclick:()=>cn(`aether_tests_${t}.csv`,`﻿`+tn(),`text/csv`)},o(`export_eval`)),L(`button`,{class:`btn-secondary small`,onclick:()=>e.click()},o(`import_json`)),e))};return a(),()=>{}}function vN(n){let r=N.settings,i=L(`span`,{class:`dim small`},`…`);navigator.storage?.persisted?.().then(async e=>{!e&&navigator.storage.persist&&(e=await navigator.storage.persist()),i.textContent=o(e?`persist_ok`:`persist_no`)}).catch(()=>{i.textContent=o(`persist_no`)});let s=(e,t,n)=>{let r=`tg_`+e,i=L(`input`,{type:`checkbox`,id:r,checked:t(),onchange:e=>{n(e.target.checked),Te()}});return L(`label`,{class:`toggle`,for:r},L(`span`,null,o(e)),i)},c=L(`input`,{class:`input`,value:r.participant,maxlength:`8`,"aria-label":o(`participant`),onchange:e=>{r.participant=e.target.value.trim()||`P01`,Te()}});return n.append(L(`div`,{class:`screen`},bn(o(`settings`),{back:`home`,right:L(`span`,{class:`icon-btn ghost`})}),L(`main`,{class:`page`},L(`section`,{class:`card`},L(`div`,{class:`label-sm`},o(`lang`)),dn(e.map(e=>({value:e,label:t[e]})),r.lang,e=>{r.lang=e,a(e),Te()}),L(`div`,{class:`label-sm`},o(`quality`)),dn([`lite`,`balanced`,`ultra`].map(e=>({value:e,label:o(`quality_`+e)})),r.quality,e=>{r.quality=e,Te()}),s(`reduce_motion`,()=>r.reduceMotion,e=>{r.reduceMotion=e}),s(`sound`,()=>r.sound,e=>{r.sound=e}),s(`grace`,()=>r.grace,e=>{r.grace=e}),s(`detect_two`,()=>r.detectTwo,e=>{r.detectTwo=e,lj.setNumHands(e?2:1)}),s(`debug_hud`,()=>r.debug,e=>{r.debug=e}),s(`force_cpu`,()=>r.forceCPU,e=>{r.forceCPU=e}),L(`label`,{class:`toggle`},L(`span`,null,o(`participant`)),c)),L(`section`,{class:`card`},L(`strong`,null,o(`storage`)),i,L(`p`,{class:`dim small`},o(`privacy_body`)),L(`button`,{class:`btn-danger`,onclick:async()=>{confirm(o(`confirm_delete`))&&(await wt(),on(`✓`),vn(`home`))}},o(`delete_all`))),L(`p`,{class:`build mono`},`${o(`build`)} ${ve} · ${lj.delegate||`—`} · ${lj.modelSource||`—`}`)))),()=>{}}var yN=document.getElementById(`app`),bN=null,xN=``;function SN(e=!1){let{route:t,params:n}=function(){let[e,t]=location.hash.replace(/^#\/?/,``).split(`?`);return{route:[`home`,`studio`,`lab`,`grimoire`,`analytics`,`settings`].includes(e)?e:`home`,params:new URLSearchParams(t??``)}}(),r=t+`?`+n.toString()+`|`+N.settings.lang;(e||r!==xN)&&(xN=r,bN?.(),bN=null,yN.replaceChildren(),bN={home:Sn,studio:xM,lab:uN,grimoire:pN,analytics:_N,settings:vN}[t](yN,n),document.body.dataset.route=t,document.body.classList.toggle(`reduce-motion`,N.settings.reduceMotion),window.scrollTo(0,0))}(async function(){yN.append(L(`div`,{class:`boot`},L(`span`,{class:`logo`},`AETHER`))),await P(),a(N.settings.lang),document.body.append(L(`div`,{id:`sr-live`,class:`sr-only`,"aria-live":`polite`})),window.addEventListener(`hashchange`,()=>SN()),window.addEventListener(`aether:rerender`,()=>SN(!0));let e=N.settings.lang,t=N.settings.reduceMotion,n=!1;(function(e){return be.add(e),()=>be.delete(e)})(()=>{N.saveError&&!n&&(n=!0,on(o(`save_failed`),4e3)),N.settings.lang!==e&&(e=N.settings.lang,a(e),SN(!0)),N.settings.reduceMotion!==t&&(t=N.settings.reduceMotion,document.body.classList.toggle(`reduce-motion`,t))}),location.hash||history.replaceState(null,``,`#/home`),SN(!0)})();