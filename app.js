/* Phase 2 split version: all application behaviour. Payroll rules are unchanged from index-optimized.html. */
    const i18n = {
        'zh': {
            'sys_title': '💰 薪資與加班費結算系統', 'status_tag': '月份獨立 / 雲端同步', 'lang_btn': '🌐 Tiếng Việt',
            'profile_upload_hint': '上傳圖片／影片', 'profile_edit_overlay': '編輯頭像', 'profile_name_ph': '輸入名稱',
            'profile_menu_upload': '📷 更換圖片／短影片', 'profile_menu_crop': '✂️ 調整位置與縮放', 'profile_menu_reset': '🔄 重設為預設頭像',
            'profile_crop_title': '調整頭像位置與縮放', 'profile_crop_hint': '在圓框內拖曳移動畫面，拉動滑桿縮放',
            'profile_zoom_out': '縮小', 'profile_zoom_in': '放大', 'profile_reset_pos': '↺ 歸零置中',
            'profile_btn_cancel': '取消', 'profile_btn_save': '套用設定',
            'profile_reset_confirm': '確定要清除目前頭像並恢復預設嗎？',
            'profile_size_err': (mb) => `檔案請小於 ${mb}MB，以確保載入流暢！`,
            'select_month': '🔍 選擇要檢視與設定的月份：',
            'month_format': (y, m) => `${y} 年 ${m} 月份結算`, 
            'period_prefix': '區間：', 'period_to': ' 至 ', 'period_edit_hint': '(點擊日期即可修改計薪週期)',
            'inc_feature_toggle': '🏆 顯示加班激勵獎金',
            'trend_title': '📊 月度薪資趨勢分析', 'trend_no_data': '尚無上月資料可供比較', 'trend_up': '較上月增加', 'trend_down': '較上月減少', 'trend_flat': '與上月持平', 
            'est_total_income_current': '當月預估實領', 'est_total_income_latest': '最新已結算總收入', 'est_total_income_selected': '薪資', 'top_ot_hours': '總加班時數：',
            'weekday_ot_hours': '平日總加班時數：', 'restday_ot_hours': '休假日總加班時數：',
            'sec1_title': '1. 該月薪資結構', 'sec1_desc': '若不修改，將自動沿用上個月的設定檔。',
            'base_salary': '本薪 (元)', 'night_allowance_label': '夜班出勤津貼 (元/天)', 'allowance_label': '該月各項津貼 (加總計算時薪)', 'add_allowance': '➕ 新增津貼項目', 'allowance_ph': '津貼名稱(如:全勤)',
            'total_base': '核定總底薪 (本薪+津貼)：', 'hourly_rate_day': '時薪 (總底薪/240)：', 'hourly_rate_night': '夜班時薪 (+夜班津貼/8)：',
            'sec2_title': '2. 該月固定扣除項目', 'add_deduction': '➕ 新增其他扣除項目', 'deduction_ph': '扣款名稱',
            'sec3_title': '3. 系統加班費倍率設定', 'wd1': '工作日(前2hr)', 'wd2': '工作日(後2hr)', 'rst1': '休假日(前2hr)', 'rst2': '休假日(3-8hr)', 'rst3': '休假日(9-12hr)', 'hol': '例/國/颱假日倍率',
            'sec4_title': '4. 每日加班 / 請假申報', 'type_ot': '加班', 'type_leave': '請假', 'date': '日期 (出勤日)', 'type': '類型', 'hours': '時數', 'ext_ot_hours': '加班時數', 'leave_hours': '請假時數', 'typhoon_ot_hours': '颱風加班時數', 'normal_ot_hours': '平日加班時數', 'is_night_shift': '🌙 夜班', 'btn_add_record': '⬇️ 新增 / 更新此筆紀錄',
            'dash_base': '當月核定總底薪 (A)', 'dash_ot': '應發加班費 (B)', 'dash_leave': '請假扣薪 (C)', 'dash_deduct': '固定扣款 (D)', 'dash_final_off': '本月實領預估 (A+B-C-D)', 'dash_final_on': '本月實領預估 (A+B-C-D+E)', 'dash_night_allow_prefix': '夜班出勤津貼 (E) - 出勤', 'dash_night_allow_suffix': '天',
            'table_title': '當月出勤異動明細', 'cal_title': '📅 當月出勤月曆', 'cal_edit_mode': '✏️ 開啟調休編輯模式', 'shift_label': '輪班班別設定',
            'th_date': '出勤日期', 'th_month': '歸屬發薪月', 'th_category': '類別', 'th_subtype': '細項類型', 'th_hours': '時數', 'th_mobile_date': '日期', 'th_mobile_detail': '明細', 'th_amount': '影響金額', 'th_action': '操作',
            'cloud_title': '☁️ 跨裝置/雲端同步', 'cloud_desc': '在電腦建立好的資料，請點「匯出備份」。到手機開啟此網頁時，點「匯入備份」就能無縫接軌！',
            'btn_export': '📤 匯出備份檔 (.json)', 'btn_import': '📥 匯入雲端備份', 'btn_clear': '🗑️ 清除當前設備的所有紀錄 (恢復原廠狀態)',
            'disc_title': '⚠️ 免責聲明', 'disc_content': '本 APP所預估的薪資、加班費及相關金額僅供參考，實際薪資、津貼、獎金及各項給付內容，仍以公司實際核發金額及相關規定為準。',
            'del': '刪除', 'alert_no_data': '目前沒有資料可以匯出喔！', 'alert_sync_ok': '✅ 資料同步成功！網頁將自動重新整理。', 'alert_format_err': '❌ 檔案格式不正確。', 'alert_read_err': '❌ 讀取檔案失敗。', 'alert_clear': '⚠️ 確定要清除所有記憶並恢復預設值嗎？', 'alert_fill': '請填寫完整的日期與大於 0 的時數！', 'alert_unit_err': '事假申報最小單位為 0.5 小時！', 'storage_full': '⚠️ 本機儲存空間不足，最新變更可能尚未保存。請先匯出備份，再清理瀏覽器資料。',
            'sub_wd': '工作日', 'sub_rst': '休假日', 'sub_reg': '例假日', 'sub_hol': '國定假日', 'sub_typhoon': '颱風假',
            'sub_pl': '事假', 'sub_sl': '病假', 'sub_ml': '生理假', 'sub_al': '特休', 'sub_annual': '年假',
            'def_d1': '勞保費', 'def_d2': '健保費', 'def_d3': '眷保費', 'def_d4': '餐費扣抵', 'badge_ot': '➕ 加班', 'badge_leave': '➖ 請假', 'unit_yuan': '元',
            'sun': '日', 'mon': '一', 'tue': '二', 'wed': '三', 'thu': '四', 'fri': '五', 'sat': '六',
            'badge_rest': '休', 'badge_regular': '例', 'badge_national': '國', 'badge_typhoon': '颱', 'auto_detect': '系統自動判定',
            'shift_a': 'A班 (六休 日例)', 'shift_b': 'B班 (日休 一例)', 'shift_c': 'C班 (一休 二例)', 'shift_d': 'D班 (二休 三例)', 'shift_e': 'E班 (三休 四例)', 'shift_f': 'F班 (四休 五例)', 'shift_g': 'G班 (五休 六例)', 'shift_h': 'H班 (一休 日例)',
            'inc_title': '🏆 加班激勵獎金（獨立計算）',
            'inc_weekday_title': '平日加班激勵獎金 (X)',
            'inc_holiday_title': '假日加班激勵獎金 (Y)',
            'inc_total_title': '激勵獎金合計',
            'inc_not_merged': '※ 不併入月薪與加班費結算',
            'inc_pass': '✅ 符合發放資格',
            'inc_fail': '⛔ 未達發放資格',
            'inc_gate_leave': '請假時數',
            'inc_gate_wd': '平日加班',
            'inc_hours_prefix': '累計',
            'inc_next_tier': (h, amt) => `再加 ${h}h 升級 NT$${amt.toLocaleString('en-US')}`,
            'inc_max_tier': '已達最高級距',
            'inc_unqualified_potential': (amt) => `（達資格原可領 NT$${amt.toLocaleString('en-US')}）`,
            'inc_cfg_toggle': '⚙️ 激勵獎金規則設定（門檻 / 金額 / 區間）',
            'inc_cfg_gate_title': '1. 發放資格與計算區間',
            'inc_cfg_max_leave': '請假時數上限 (hr)',
            'inc_cfg_min_wd': '平日加班最低門檻 (hr)',
            'inc_cfg_cycle': '計算區間 (起日 ~ 迄日)',
            'inc_cfg_exclude_special': '特休與年假不計入請假時數上限',
            'inc_cfg_wd_title': '2. 平日加班獎金級距 (X)',
            'inc_cfg_hol_title': '3. 假日加班獎金級距 (Y)',
            'inc_cfg_reset': '↺ 恢復預設規則',
            'inc_cfg_reset_confirm': '確定要將激勵獎金的門檻與金額恢復為預設值嗎？',
            'quick_add_toggle': '⚡ 啟用快速鍵',
            'quick_add_name_label': '快速鍵名稱',
            'quick_add_default': '新增加班紀錄',
            'quick_add_done': '✓ 已新增紀錄',
            'quick_add_updated': '✓ 已更新紀錄',
            'quick_add_preview_prefix': '即將送出：',
            'quick_add_preview_empty': '尚未選擇申報內容',
            'quick_sound_label': '快速鍵音效',
            'quick_sound_default': '內建收銀機音效',
            'quick_sound_test': '🔊 試聽',
            'quick_sound_upload': '🎵 上傳音檔',
            'quick_sound_reset': '↺ 預設',
            'quick_sound_size_err': '音檔請小於 5MB！',
            'pro_toast_unlocked': '✨ 彩蛋解鎖！已顯示 PRO 模式開關',
            'pro_toast_hidden': '🔒 已隱藏 PRO 模式開關',
            'pro_toast_on': '🚀 已開啟 PRO 完整版',
            'pro_toast_off': '🍃 已切換回精簡版',
            'dark_toast_on': '🌙 已切換為深色主題',
            'dark_toast_off': '☀️ 已切換為淺色主題'
        },
        'vi': {
            'sys_title': '💰 Tính Lương & Làm Thêm Giờ', 'status_tag': 'Tháng Độc Lập / Đồng Bộ', 'lang_btn': '🌐 中文版',
            'profile_upload_hint': 'Tải ảnh / video', 'profile_edit_overlay': 'Sửa ảnh', 'profile_name_ph': 'Nhập tên',
            'profile_menu_upload': '📷 Đổi ảnh / video ngắn', 'profile_menu_crop': '✂️ Chỉnh vị trí & thu phóng', 'profile_menu_reset': '🔄 Đặt lại mặc định',
            'profile_crop_title': 'Chỉnh vị trí & thu phóng', 'profile_crop_hint': 'Kéo khung tròn để di chuyển, kéo thanh để thu phóng',
            'profile_zoom_out': 'Thu nhỏ', 'profile_zoom_in': 'Phóng to', 'profile_reset_pos': '↺ Về chính giữa',
            'profile_btn_cancel': 'Hủy', 'profile_btn_save': 'Áp dụng',
            'profile_reset_confirm': 'Bạn có chắc muốn xóa ảnh đại diện hiện tại và đặt lại mặc định?',
            'profile_size_err': (mb) => `Vui lòng chọn tệp nhỏ hơn ${mb}MB để tải mượt mà!`,
            'select_month': '🔍 Chọn tháng để xem & cài đặt:', 
            'month_format': (y, m) => `Kỳ lương tháng ${m}/${y}`, 
            'period_prefix': 'Kỳ: ', 'period_to': ' đến ', 'period_edit_hint': '(Bấm vào ngày để sửa chu kỳ)',
            'inc_feature_toggle': '🏆 Hiển thị thưởng khuyến khích tăng ca',
            'trend_title': '📊 Phân tích xu hướng lương', 'trend_no_data': 'Không có dữ liệu tháng trước để so sánh', 'trend_up': 'Tăng so với tháng trước', 'trend_down': 'Giảm so với tháng trước', 'trend_flat': 'Tương đương tháng trước', 
            'est_total_income_current': 'Thu nhập ước tính tháng này', 'est_total_income_latest': 'Thu nhập đã chốt mới nhất', 'est_total_income_selected': 'Thu nhập', 'top_ot_hours': 'Tổng giờ tăng ca: ',
            'weekday_ot_hours': 'Giờ tăng ca ngày thường: ', 'restday_ot_hours': 'Giờ tăng ca ngày nghỉ: ',
            'apply_to': (m) => `Áp dụng cho: kỳ ${m}`, 'sec1_title': '1. Cấu trúc lương tháng này', 'sec1_desc': 'Nếu không sửa đổi, sẽ tự động áp dụng cài đặt của tháng trước.',
            'base_salary': 'Lương cơ bản (VND)', 'night_allowance_label': 'Phụ cấp ca đêm (VND/ngày)', 'allowance_label': 'Phụ cấp tháng này (cộng vào để tính lương theo giờ)', 'add_allowance': '➕ Thêm phụ cấp', 'allowance_ph': 'Tên phụ cấp (vd: Chuyên cần)',
            'total_base': 'Tổng lương duyệt (Lương + Phụ cấp):', 'hourly_rate_day': 'Lương giờ (Tổng/240):', 'hourly_rate_night': 'Lương giờ ca đêm (+PC/8):',
            'sec2_title': '2. Các khoản khấu trừ cố định', 'add_deduction': '➕ Thêm khoản khấu trừ khác', 'deduction_ph': 'Tên khoản trừ',
            'sec3_title': '3. Cài đặt hệ số làm thêm', 'wd1': 'Ngày thường (2 giờ đầu)', 'wd2': 'Ngày thường (Sau 2 giờ)', 'rst1': 'Ngày nghỉ (2 giờ đầu)', 'rst2': 'Ngày nghỉ (3-8 giờ)', 'rst3': 'Ngày nghỉ (9-12 giờ)', 'hol': 'Hệ số Lễ/Quốc khánh/Bão',
            'sec4_title': '4. Báo cáo Tăng ca / Nghỉ phép', 'type_ot': 'Tăng ca', 'type_leave': 'Nghỉ phép', 'date': 'Ngày', 'type': 'Loại', 'hours': 'Số giờ', 'ext_ot_hours': 'Số giờ tăng ca', 'leave_hours': 'Giờ nghỉ phép', 'typhoon_ot_hours': 'Giờ TC bão', 'normal_ot_hours': 'Giờ TC thường', 'is_night_shift': '🌙 Ca đêm', 'btn_add_record': '⬇️ Thêm / Cập nhật bản ghi',
            'dash_base': 'Tổng lương cơ bản (A)', 'dash_ot': 'Tiền tăng ca (B)', 'dash_leave': 'Khấu trừ nghỉ phép (C)', 'dash_deduct': 'Khấu trừ cố định (D)', 'dash_final_off': 'Thực lãnh dự kiến (A+B-C-D)', 'dash_final_on': 'Thực lãnh dự kiến (A+B+E-C-D)', 'dash_night_allow_prefix': 'PC ca đêm (E) -', 'dash_night_allow_suffix': 'ngày',
            'table_title': 'Chi tiết chuyên cần tháng này', 'cal_title': '📅 Lịch chuyên cần tháng này', 'cal_edit_mode': '✏️ Chế độ chỉnh sửa lịch', 'shift_label': 'Cài đặt ca làm việc',
            'th_date': 'Ngày', 'th_month': 'Tháng nhận lương', 'th_category': 'Hạng mục', 'th_subtype': 'Loại chi tiết', 'th_hours': 'Số giờ', 'th_mobile_date': 'Ngày', 'th_mobile_detail': 'Chi tiết', 'th_amount': 'Số tiền ảnh hưởng', 'th_action': 'Thao tác',
            'cloud_title': '☁️ Đồng bộ đám mây/Thiết bị', 'cloud_desc': 'Dữ liệu tạo trên máy tính, vui lòng nhấp "Xuất bản sao lưu". Khi mở trên điện thoại, hãy nhấp "Nhập sao lưu đám mây" để đồng bộ liền mạch!',
            'btn_export': '📤 Xuất bản sao lưu (.json)', 'btn_import': '📥 Nhập sao lưu đám mây', 'btn_clear': '🗑️ Xóa tất cả bản ghi thiết bị này (Mặc định)',
            'disc_title': '⚠️ Tuyên bố miễn trừ trách nhiệm', 'disc_content': 'Lương, tiền làm thêm giờ và các khoản liên quan ước tính trong APP này chỉ mang tính tham khảo, vui lòng tuân theo số tiền thực tế và quy định của công ty.',
            'del': 'Xóa', 'alert_no_data': 'Hiện không có dữ liệu để xuất!', 'alert_sync_ok': '✅ Đồng bộ thành công! Trang web sẽ tự động làm mới.', 'alert_format_err': '❌ Định dạng tệp không chính xác.', 'alert_read_err': '❌ Đọc tệp thất bại.', 'alert_clear': '⚠️ Bạn có chắc chắn muốn xóa tất cả bộ nhớ không?', 'alert_fill': 'Vui lòng điền đầy đủ ngày và số giờ > 0!', 'alert_unit_err': 'Đơn vị tối thiểu cho việc riêng là 0.5 giờ!', 'storage_full': '⚠️ Bộ nhớ thiết bị đã đầy, thay đổi mới nhất có thể chưa được lưu. Hãy xuất bản sao lưu trước.',
            'sub_wd': 'Ngày thường', 'sub_rst': 'Ngày nghỉ', 'sub_reg': 'Ngày lễ', 'sub_hol': 'Quốc khánh', 'sub_typhoon': 'Nghỉ bão',
            'sub_pl': 'Việc riêng', 'sub_sl': 'Ốm', 'sub_ml': 'Sinh lý', 'sub_al': 'Phép năm', 'sub_annual': 'Nghỉ hàng năm',
            'def_d1': 'Bảo hiểm LĐ', 'def_d2': 'Bảo hiểm YT', 'def_d3': 'Bảo hiểm NPT', 'def_d4': 'Khấu trừ tiền ăn', 'badge_ot': '➕ Tăng ca', 'badge_leave': '➖ Phép', 'unit_yuan': 'VND',
            'sun': 'CN', 'mon': 'T2', 'tue': 'T3', 'wed': 'T4', 'thu': 'T5', 'fri': 'T6', 'sat': 'T7',
            'badge_rest': 'N', 'badge_regular': 'L', 'badge_national': 'Q', 'badge_typhoon': 'Bão', 'auto_detect': 'Tự động',
            'shift_a': 'Ca A (T7 Nghỉ, CN Lễ)', 'shift_b': 'Ca B (CN Nghỉ, T2 Lễ)', 'shift_c': 'Ca C (T2 Nghỉ, T3 Lễ)', 'shift_d': 'Ca D (T3 Nghỉ, T4 Lễ)', 'shift_e': 'Ca E (T4 Nghỉ, T5 Lễ)', 'shift_f': 'Ca F (T5 Nghỉ, T6 Lễ)', 'shift_g': 'Ca G (T6 Nghỉ, T7 Lễ)', 'shift_h': 'Ca H (T2 Nghỉ, CN Lễ)',
            'inc_title': '🏆 Thưởng Khuyến Khích Tăng Ca (Độc Lập)',
            'inc_weekday_title': 'Thưởng tăng ca ngày thường (X)',
            'inc_holiday_title': 'Thưởng tăng ca ngày nghỉ (Y)',
            'inc_total_title': 'Tổng thưởng khuyến khích',
            'inc_not_merged': '※ Không gộp vào lương tháng & tiền tăng ca',
            'inc_pass': '✅ Đủ điều kiện',
            'inc_fail': '⛔ Chưa đủ điều kiện',
            'inc_gate_leave': 'Giờ nghỉ phép',
            'inc_gate_wd': 'Tăng ca thường',
            'inc_hours_prefix': 'Tích lũy',
            'inc_next_tier': (h, amt) => `Thêm ${h}h để lên NT$${amt.toLocaleString('en-US')}`,
            'inc_max_tier': 'Đã đạt mức cao nhất',
            'inc_unqualified_potential': (amt) => `(Nếu đủ ĐK: NT$${amt.toLocaleString('en-US')})`,
            'inc_cfg_toggle': '⚙️ Cài đặt quy tắc thưởng (Điều kiện / Mức thưởng / Chu kỳ)',
            'inc_cfg_gate_title': '1. Điều kiện & Chu kỳ tính',
            'inc_cfg_max_leave': 'Giới hạn giờ nghỉ phép (hr)',
            'inc_cfg_min_wd': 'Tăng ca thường tối thiểu (hr)',
            'inc_cfg_cycle': 'Chu kỳ (Từ ngày ~ Đến ngày)',
            'inc_cfg_exclude_special': 'Không tính phép năm vào giới hạn nghỉ phép',
            'inc_cfg_wd_title': '2. Mức thưởng tăng ca ngày thường (X)',
            'inc_cfg_hol_title': '3. Mức thưởng tăng ca ngày nghỉ (Y)',
            'inc_cfg_reset': '↺ Khôi phục mặc định',
            'inc_cfg_reset_confirm': 'Khôi phục tất cả quy tắc thưởng khuyến khích về mặc định?',
            'quick_add_toggle': '⚡ Bật nút thao tác nhanh',
            'quick_add_name_label': 'Tên nút nhanh',
            'quick_add_default': 'Thêm nhanh tăng ca',
            'quick_add_done': '✓ Đã thêm bản ghi',
            'quick_add_updated': '✓ Đã cập nhật bản ghi',
            'quick_add_preview_prefix': 'Sắp gửi: ',
            'quick_add_preview_empty': 'Chưa chọn nội dung',
            'quick_sound_label': 'Âm thanh nút nhanh',
            'quick_sound_default': 'Mặc định (Máy tính tiền)',
            'quick_sound_test': '🔊 Nghe thử',
            'quick_sound_upload': '🎵 Tải âm thanh',
            'quick_sound_reset': '↺ Mặc định',
            'quick_sound_size_err': 'Vui lòng chọn tệp âm thanh nhỏ hơn 5MB!',
            'pro_toast_unlocked': '✨ Mở khóa thành công! Đã hiện nút PRO',
            'pro_toast_hidden': '🔒 Đã ẩn nút PRO',
            'pro_toast_on': '🚀 Đã bật phiên bản PRO đầy đủ',
            'pro_toast_off': '🍃 Đã chuyển về phiên bản rút gọn',
            'dark_toast_on': '🌙 Đã bật giao diện tối',
            'dark_toast_off': '☀️ Đã bật giao diện sáng'
        }
    };

    const SUPPORTED_LANGS = ['zh', 'vi'];
    const savedLang = localStorage.getItem('salaryAppLang');
    let currentLang = SUPPORTED_LANGS.includes(savedLang) ? savedLang : 'zh';
    function t(key) { return i18n[currentLang]?.[key] ?? i18n.zh[key] ?? key; }

    /* ================= 共用安全與日期工具 =================
       日期字串一律以本地年月日解析，避免 new Date('YYYY-MM-DD') 在
       UTC 以西時區被解讀成前一天；今天也改用本地日期而非 UTC 日期。 */
    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
    const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
    const toFiniteNumber = (value, fallback = 0) => {
        const num = Number(value);
        return Number.isFinite(num) ? num : fallback;
    };
    const clampNumber = (value, min, max) => Math.min(max, Math.max(min, value));

    function parseLocalDate(value) {
        if (typeof value !== 'string') return null;
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!match) return null;
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
            ? date
            : null;
    }

    function formatLocalDate(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function todayLocalStr() {
        return formatLocalDate(new Date());
    }

    function isValidMonthStr(value) {
        if (typeof value !== 'string') return false;
        const match = /^(\d{4})-(\d{2})$/.exec(value);
        return Boolean(match) && Number(match[1]) >= 2000 && Number(match[1]) <= 2100 &&
            Number(match[2]) >= 1 && Number(match[2]) <= 12;
    }

    function dateWithClampedDay(year, monthIndex, day) {
        const lastDay = new Date(year, monthIndex + 1, 0).getDate();
        return new Date(year, monthIndex, clampNumber(Math.trunc(toFiniteNumber(day, 1)), 1, lastDay));
    }

    function getCycleRange(monthStr, config = {}) {
        if (!isValidMonthStr(monthStr)) return null;
        const [year, month] = monthStr.split('-').map(Number);
        const cycleStart = clampNumber(Math.trunc(toFiniteNumber(config.cycleStart, 26)) || 26, 1, 31);
        const cycleEnd = clampNumber(Math.trunc(toFiniteNumber(config.cycleEnd, 25)) || 25, 1, 31);
        const startOffset = cycleStart > 15 ? -1 : 0;
        let startD = dateWithClampedDay(year, month - 1 + startOffset, cycleStart);
        const endD = dateWithClampedDay(year, month - 1, cycleEnd);
        // 只修正原本會形成空區間的設定（例如 10 日至 9 日），不改變既有有效週期。
        if (endD < startD) startD = dateWithClampedDay(year, month - 2, cycleStart);
        return { startD, endD, startStr: formatLocalDate(startD), endStr: formatLocalDate(endD) };
    }

    let storageWarningShown = false;
    function safeLocalStorageSet(key, value, warnUser = false) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (err) {
            console.error('Local storage write failed:', err);
            if (warnUser && !storageWarningShown) {
                storageWarningShown = true;
                alert(t('storage_full'));
            }
            return false;
        }
    }

    const VALID_DAY_TYPES = new Set(['workday', 'restday', 'regularHoliday', 'nationalHoliday', 'typhoon']);
    const VALID_OT_SUBTYPES = new Set(['工作日', '平日', '休假日', '休息日', '例假日', '國定假日', '颱風假']);
    const VALID_LEAVE_SUBTYPES = new Set(['事假', '病假', '生理假', '特休', '年假']);

    function sanitizeText(value, maxLength, fallback = '') {
        return typeof value === 'string' ? value.slice(0, maxLength) : fallback;
    }

    function sanitizeMoneyValue(value, fallback = 0) {
        if (value === '') return '';
        if (value === null || value === undefined) return fallback;
        const num = Number(value);
        return Number.isFinite(num) && Math.abs(num) <= 1000000000 ? num : fallback;
    }

    function sanitizeRateValue(value, fallback) {
        const num = Number(value);
        return Number.isFinite(num) && num >= 0 && num <= 100 ? num : fallback;
    }

    function defaultDeductions() {
        return [
            { name: '勞保費', amount: 0, isDefault: true },
            { name: '健保費', amount: 0, isDefault: true },
            { name: '眷保費', amount: 0, isDefault: true },
            { name: '餐費扣抵', amount: 0, isDefault: true }
        ];
    }

    function sanitizeItemList(value, includeDefaultFlag = false) {
        if (!Array.isArray(value)) return [];
        return value.slice(0, 100).filter(isPlainObject).map((item) => {
            const clean = {
                name: sanitizeText(item.name, 100),
                amount: sanitizeMoneyValue(item.amount, 0)
            };
            if (includeDefaultFlag) clean.isDefault = item.isDefault === true;
            return clean;
        });
    }

    function sanitizeConfig(raw = {}) {
        const source = isPlainObject(raw) ? raw : {};
        const customDays = {};
        if (isPlainObject(source.customDays)) {
            Object.entries(source.customDays).slice(0, 500).forEach(([date, type]) => {
                if (parseLocalDate(date) && VALID_DAY_TYPES.has(type)) customDays[date] = type;
            });
        }
        return {
            cycleStart: clampNumber(Math.trunc(toFiniteNumber(source.cycleStart, 26)) || 26, 1, 31),
            cycleEnd: clampNumber(Math.trunc(toFiniteNumber(source.cycleEnd, 25)) || 25, 1, 31),
            baseSalary: sanitizeMoneyValue(source.baseSalary, 30000),
            isNightShiftMode: source.isNightShiftMode === true,
            nightShiftAllowance: sanitizeMoneyValue(source.nightShiftAllowance, 300),
            shiftType: Object.prototype.hasOwnProperty.call(shiftRules, source.shiftType) ? source.shiftType : 'A',
            customDays,
            allowances: sanitizeItemList(source.allowances),
            deductions: Array.isArray(source.deductions)
                ? sanitizeItemList(source.deductions, true)
                : defaultDeductions()
        };
    }

    function sanitizeSettings(raw = {}) {
        const source = isPlainObject(raw) ? raw : {};
        return {
            appTitle: sanitizeText(source.appTitle, 100),
            baseSalary: sanitizeMoneyValue(source.baseSalary, 30000),
            rate_wd1: sanitizeRateValue(source.rate_wd1, 1.34),
            rate_wd2: sanitizeRateValue(source.rate_wd2, 1.67),
            rate_rst1: sanitizeRateValue(source.rate_rst1, 2),
            rate_rst2: sanitizeRateValue(source.rate_rst2, 2),
            rate_rst3: sanitizeRateValue(source.rate_rst3, 2.67),
            rate_hol: sanitizeRateValue(source.rate_hol, 2),
            quickAddEnabled: source.quickAddEnabled === true,
            quickAddLabel: sanitizeText(source.quickAddLabel, 40)
        };
    }

    function sanitizeTierList(value, defaults) {
        return defaults.map((fallback, index) => {
            const tier = Array.isArray(value) && isPlainObject(value[index]) ? value[index] : {};
            return {
                minHours: clampNumber(toFiniteNumber(tier.minHours, fallback.minHours), 0, 1000),
                amount: clampNumber(toFiniteNumber(tier.amount, fallback.amount), 0, 1000000000)
            };
        });
    }

    function sanitizeIncentiveConfig(raw) {
        const defaults = DEFAULT_INCENTIVE_CONFIG;
        const source = isPlainObject(raw) ? raw : {};
        const cycle = isPlainObject(source.cycle) ? source.cycle : {};
        const eligibility = isPlainObject(source.eligibility) ? source.eligibility : {};
        const startDay = clampNumber(Math.trunc(toFiniteNumber(cycle.startDay, defaults.cycle.startDay)) || defaults.cycle.startDay, 1, 31);
        const endDay = clampNumber(Math.trunc(toFiniteNumber(cycle.endDay, defaults.cycle.endDay)) || defaults.cycle.endDay, 1, 31);
        const excluded = Array.isArray(eligibility.excludedLeaveTypes)
            ? eligibility.excludedLeaveTypes.filter((type) => type === '特休' || type === '年假')
            : [];
        return {
            enabled: source.enabled !== false,
            cycle: {
                startDay,
                endDay,
                startMonthOffset: cycle.startMonthOffset === 0 || cycle.startMonthOffset === -1
                    ? cycle.startMonthOffset
                    : (startDay > 15 ? -1 : 0)
            },
            eligibility: {
                maxLeaveHours: clampNumber(toFiniteNumber(eligibility.maxLeaveHours, defaults.eligibility.maxLeaveHours), 0, 1000),
                minWeekdayOvertimeHours: clampNumber(toFiniteNumber(eligibility.minWeekdayOvertimeHours, defaults.eligibility.minWeekdayOvertimeHours), 0, 1000),
                excludedLeaveTypes: [...new Set(excluded)],
                applyGateToHolidayBonus: eligibility.applyGateToHolidayBonus !== false
            },
            weekdayTiers: sanitizeTierList(source.weekdayTiers, defaults.weekdayTiers),
            holidayTiers: sanitizeTierList(source.holidayTiers, defaults.holidayTiers)
        };
    }

    function sanitizeRecords(value) {
        if (!Array.isArray(value)) return null;
        const usedIds = new Set();
        let fallbackId = Date.now();
        return value.slice(0, 20000).flatMap((raw) => {
            if (!isPlainObject(raw) || !parseLocalDate(raw.date)) return [];
            const validSubtype = raw.mainType === '加班'
                ? VALID_OT_SUBTYPES.has(raw.subType)
                : raw.mainType === '請假' && VALID_LEAVE_SUBTYPES.has(raw.subType);
            const hours = Number(raw.hours);
            if (!validSubtype || !Number.isFinite(hours) || hours < 0 || hours > 24) return [];
            let id = Number(raw.id);
            if (!Number.isFinite(id) || usedIds.has(id)) {
                do { fallbackId += 1; } while (usedIds.has(fallbackId));
                id = fallbackId;
            }
            usedIds.add(id);
            return [{
                id,
                date: raw.date,
                salaryMonth: getSalaryMonth(raw.date),
                mainType: raw.mainType,
                subType: raw.subType,
                hours
            }];
        });
    }

    function normalizeBackupData(raw) {
        if (!isPlainObject(raw)) return null;
        const knownKeys = ['settings', 'monthlyConfigs', 'records', 'incentiveConfig'];
        if (!knownKeys.some((key) => Object.prototype.hasOwnProperty.call(raw, key))) return null;
        if (raw.settings !== undefined && !isPlainObject(raw.settings)) return null;
        if (raw.monthlyConfigs !== undefined && !isPlainObject(raw.monthlyConfigs)) return null;
        if (raw.records !== undefined && !Array.isArray(raw.records)) return null;
        if (raw.incentiveConfig !== undefined && !isPlainObject(raw.incentiveConfig)) return null;

        const cleanMonthlyConfigs = {};
        Object.entries(raw.monthlyConfigs || {}).slice(0, 240).forEach(([month, config]) => {
            if (isValidMonthStr(month)) cleanMonthlyConfigs[month] = sanitizeConfig(config);
        });
        const normalized = {
            settings: sanitizeSettings(raw.settings),
            monthlyConfigs: cleanMonthlyConfigs,
            records: sanitizeRecords(raw.records || []),
            incentiveConfig: sanitizeIncentiveConfig(raw.incentiveConfig)
        };
        // 相容舊版備份的頂層 allowances / deductions。
        if (Array.isArray(raw.allowances)) normalized.allowances = sanitizeItemList(raw.allowances);
        if (Array.isArray(raw.deductions)) normalized.deductions = sanitizeItemList(raw.deductions, true);
        return normalized;
    }

    /* 設定與倍率快取：避免每次重繪、每一筆紀錄都深拷貝設定或重讀 DOM。 */
    const configCache = new Map();
    let ratesCache = null;
    function invalidateConfigCache() { configCache.clear(); }
    function invalidateRatesCache() { ratesCache = null; }
    function getRates() {
        if (ratesCache) return ratesCache;
        ratesCache = {
            wd1: sanitizeRateValue(document.getElementById('rate_wd1')?.value, 1.34),
            wd2: sanitizeRateValue(document.getElementById('rate_wd2')?.value, 1.67),
            rst1: sanitizeRateValue(document.getElementById('rate_rst1')?.value, 2),
            rst2: sanitizeRateValue(document.getElementById('rate_rst2')?.value, 2),
            rst3: sanitizeRateValue(document.getElementById('rate_rst3')?.value, 2.67),
            hol: sanitizeRateValue(document.getElementById('rate_hol')?.value, 2)
        };
        return ratesCache;
    }

    /* 高頻輸入先更新畫面，250ms 後再序列化保存；離開頁面時立即補存。 */
    let saveMemoryTimer = null;
    function scheduleSaveMemory(delay = 250) {
        invalidateConfigCache();
        clearTimeout(saveMemoryTimer);
        saveMemoryTimer = setTimeout(() => {
            saveMemoryTimer = null;
            saveMemory();
        }, delay);
    }
    function cancelScheduledSave() {
        clearTimeout(saveMemoryTimer);
        saveMemoryTimer = null;
    }
    function flushScheduledSave() {
        if (!saveMemoryTimer) return;
        cancelScheduledSave();
        saveMemory();
    }
    window.addEventListener('pagehide', flushScheduledSave);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushScheduledSave();
    });

    function getEffectiveOtSubType(record, monthStr) {
        if (record.subType === '颱風假') return '颱風假';
        const dayType = resolveDayType(record.date, monthStr);
        if (dayType === 'restday') return '休假日';
        if (dayType === 'regularHoliday') return '例假日';
        if (dayType === 'nationalHoliday') return '國定假日';
        return '工作日';
    }

    function toggleLang() {
        currentLang = currentLang === 'zh' ? 'vi' : 'zh';
        safeLocalStorageSet('salaryAppLang', currentLang);
        applyTranslations();
    }

    function applyTranslations(options = {}) {
        const refreshData = options.refreshData !== false;
        document.documentElement.lang = currentLang === 'vi' ? 'vi' : 'zh-TW';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = t(el.getAttribute('data-i18n'));
            if (typeof value !== 'string') return;
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'number')) {
                if (el.placeholder) el.placeholder = value;
            } else {
                el.textContent = value;
            }
        });
        if (!refreshData) return;
        buildMonthDropdown();
        toggleRecordType({ preserveHours: true });
        onMonthChange();
        syncQuickAddUI();
        if (typeof QuickSoundModule !== 'undefined') QuickSoundModule.refreshStatus();
    }

    const abbrevMap = {
        'zh': { '工作日': '平', '休假日': '休', '例假日': '例', '國定假日': '國', '颱風假': '颱', '事假': '事', '病假': '病', '生理假': '生', '特休': '特', '年假': '年' },
        'vi': { '工作日': 'T.Thường', '休假日': 'Nghỉ', '例假日': 'Lễ', '國定假日': 'Quốc', '颱風假': 'Bão', '事假': 'Việc', '病假': 'Ốm', '生理假': 'SL', '特休': 'Phép', '年假': 'Năm' }
    };
    
    const subtypeKeys = { '工作日': 'sub_wd', '休假日': 'sub_rst', '例假日': 'sub_reg', '國定假日': 'sub_hol', '颱風假': 'sub_typhoon', '事假': 'sub_pl', '病假': 'sub_sl', '生理假': 'sub_ml', '特休': 'sub_al', '年假': 'sub_annual' };
    const defDeductKeys = { '勞保費': 'def_d1', '健保費': 'def_d2', '眷保費': 'def_d3', '餐費扣抵': 'def_d4' };

    const taiwanNationalHolidays = [
        "2025-01-01", "2025-01-25", "2025-01-26", "2025-01-27", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-02-28", "2025-04-03", "2025-04-04", "2025-05-01", "2025-05-30", "2025-05-31", "2025-10-06", "2025-10-10",
        "2026-01-01", "2026-02-16", "2026-02-17", "2026-02-18", "2026-02-19", "2026-02-20", "2026-02-23", "2026-02-24", "2026-02-28", "2026-04-03", "2026-04-04", "2026-04-05", "2026-04-06", "2026-05-01", "2026-06-19", "2026-09-25", "2026-10-10",
        "2027-01-01", "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-11", "2027-02-28", "2027-04-04", "2027-04-05", "2027-05-01", "2027-06-09", "2027-09-15", "2027-10-10"
    ];

    const taiwanNationalHolidaySet = new Set(taiwanNationalHolidays);

    const shiftRules = {
        'A': { rest: 6, regular: 0 },
        'B': { rest: 0, regular: 1 },
        'C': { rest: 1, regular: 2 },
        'D': { rest: 2, regular: 3 },
        'E': { rest: 3, regular: 4 },
        'F': { rest: 4, regular: 5 },
        'G': { rest: 5, regular: 6 },
        'H': { rest: 1, regular: 0 }
    };

    const DEFAULT_INCENTIVE_CONFIG = {
        enabled: true,
        cycle: { startDay: 26, endDay: 25, startMonthOffset: -1 },
        eligibility: {
            maxLeaveHours: 16,
            minWeekdayOvertimeHours: 30,
            excludedLeaveTypes: [],
            applyGateToHolidayBonus: true
        },
        weekdayTiers: [
            { minHours: 30, amount: 1000 },
            { minHours: 40, amount: 1500 },
            { minHours: 50, amount: 2000 }
        ],
        holidayTiers: [
            { minHours: 16, amount: 1500 },
            { minHours: 24, amount: 2000 },
            { minHours: 32, amount: 3000 }
        ]
    };

    let records = [];
    let monthlyConfigs = {}; 
    let incentiveConfig = JSON.parse(JSON.stringify(DEFAULT_INCENTIVE_CONFIG));
    const STORAGE_KEY = 'salaryApp_DynamicMonth_Data';
    const PRO_STORAGE_KEY = 'laix4_overtime_pro_mode';
    const DARK_STORAGE_KEY = 'laix4_overtime_dark_mode';

    function isDarkMode() {
        return document.body.classList.contains('dark-mode');
    }

    function applyDarkMode(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        safeLocalStorageSet(DARK_STORAGE_KEY, isDark ? '1' : '0');
        const btn = document.getElementById('btnDarkMode');
        if (btn) btn.textContent = isDark ? '☀️' : '🌙';
    }

    function toggleDarkMode() {
        if (!isProMode()) return;
        const nextDark = !isDarkMode();
        applyDarkMode(nextDark);
        playProSound(nextDark ? 'on' : 'off');
        showProToast(nextDark ? t('dark_toast_on') : t('dark_toast_off'), nextDark);
    }
    // 獨立記錄 PRO 開關是否顯示，與 PRO 模式啟用狀態分開保存。
    const PRO_REVEALED_KEY = 'laix4_overtime_pro_revealed';

    /* ================= PRO 模式狀態、Toast、音效與彩蛋初始化 ================= */
    function isProMode() {
        return document.body.classList.contains('pro-mode');
    }

    let proToastTimer = null;
    function showProToast(message, isProHighlight = false) {
        const toast = document.getElementById('proToast');
        if (!toast) return;

        toast.textContent = message;
        toast.classList.toggle('pro-active', isProHighlight);
        toast.classList.remove('show');

        // 強制重繪，讓連續切換時動畫也能重新播放
        void toast.offsetWidth;
        toast.classList.add('show');

        clearTimeout(proToastTimer);
        proToastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    }

    let proAudioCtx = null;
    function playProSound(type) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!proAudioCtx) proAudioCtx = new AudioCtx();
            if (proAudioCtx.state === 'suspended') proAudioCtx.resume().catch(() => {});

            const now = proAudioCtx.currentTime;
            const patterns = {
                // 彩蛋解鎖：輕快上行三音 (C6 -> E6 -> G6)
                unlock: [
                    { freq: 1046.5, start: 0.00, dur: 0.14, gain: 0.12, wave: 'sine' },
                    { freq: 1318.5, start: 0.07, dur: 0.16, gain: 0.12, wave: 'sine' },
                    { freq: 1568.0, start: 0.14, dur: 0.28, gain: 0.14, wave: 'triangle' }
                ],
                // 隱藏開關：柔和下行兩音 (E5 -> C5)
                hide: [
                    { freq: 659.25, start: 0.00, dur: 0.11, gain: 0.10, wave: 'sine' },
                    { freq: 523.25, start: 0.07, dur: 0.18, gain: 0.10, wave: 'sine' }
                ],
                // 開啟 PRO 完整版：清亮升級三音 (A5 -> C#6 -> E6)
                on: [
                    { freq: 880.0,  start: 0.00, dur: 0.12, gain: 0.11, wave: 'triangle' },
                    { freq: 1108.7, start: 0.06, dur: 0.15, gain: 0.12, wave: 'triangle' },
                    { freq: 1318.5, start: 0.12, dur: 0.30, gain: 0.14, wave: 'sine' }
                ],
                // 切回精簡版：輕柔下行兩音 (G5 -> D5)
                off: [
                    { freq: 783.99, start: 0.00, dur: 0.11, gain: 0.10, wave: 'sine' },
                    { freq: 587.33, start: 0.07, dur: 0.20, gain: 0.09, wave: 'sine' }
                ]
            };

            const notes = patterns[type];
            if (!notes) return;

            notes.forEach(n => {
                const osc = proAudioCtx.createOscillator();
                const gainNode = proAudioCtx.createGain();

                osc.type = n.wave;
                osc.frequency.setValueAtTime(n.freq, now + n.start);

                // 柔和起音與指數淡出，避免破音或爆音
                gainNode.gain.setValueAtTime(0.0001, now + n.start);
                gainNode.gain.linearRampToValueAtTime(n.gain, now + n.start + 0.012);
                gainNode.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

                osc.connect(gainNode).connect(proAudioCtx.destination);
                osc.start(now + n.start);
                osc.stop(now + n.start + n.dur + 0.02);
            });
        } catch (e) {
            // 靜默容錯，不影響正常切換
        }
    }

    function initProModeEasterEgg() {
        const triggerEl = document.getElementById('laix4Trigger');
        const switchBox = document.getElementById('proSwitchBox');
        const proToggle = document.getElementById('proModeToggle');
        if (!triggerEl || !switchBox || !proToggle) return;

        function applyProMode(isPro, shouldRecalculate = true) {
            document.body.classList.toggle('pro-mode', isPro);
            proToggle.checked = isPro;
            safeLocalStorageSet(PRO_STORAGE_KEY, isPro ? '1' : '0');

            if (shouldRecalculate) {
                syncQuickAddUI();
                updateUI();
            }
        }

        // 還原 PRO 模式啟用狀態；此狀態不再影響開關本身的顯示／隱藏。
        const savedPro = localStorage.getItem(PRO_STORAGE_KEY) === '1';
        applyProMode(savedPro, false);
        applyDarkMode(localStorage.getItem(DARK_STORAGE_KEY) === '1');

        // 獨立還原 PRO 開關顯示狀態；預設隱藏，重整後維持上次設定。
        const savedRevealed = localStorage.getItem(PRO_REVEALED_KEY) === '1';
        switchBox.classList.toggle('revealed', savedRevealed);

        function setSwitchRevealed(isRevealed) {
            switchBox.classList.toggle('revealed', isRevealed);
            safeLocalStorageSet(PRO_REVEALED_KEY, isRevealed ? '1' : '0');
        }

        // 彩蛋：0.8 秒內連點 3 下 Designed by laix4 顯示／收合 PRO 開關
        let tapCount = 0;
        let tapTimer = null;

        // 長按 1 秒解鎖；按住期間由 .is-pressing 顯示 CSS 進度填充。
        let pressTimer = null;
        let longPressTriggered = false;
        const pressDuration = 1000;

        function clearPressState() {
            clearTimeout(pressTimer);
            triggerEl.classList.remove('is-pressing');
        }

        triggerEl.addEventListener('pointerdown', (event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            longPressTriggered = false;
            clearPressState();
            triggerEl.classList.add('is-pressing');
            pressTimer = setTimeout(() => {
                longPressTriggered = true;
                triggerEl.classList.remove('is-pressing');
                tapCount = 0;
                clearTimeout(tapTimer);
                const isRevealed = !switchBox.classList.contains('revealed');
                setSwitchRevealed(isRevealed);
                if (navigator.vibrate) navigator.vibrate(35);
                playProSound(isRevealed ? 'unlock' : 'hide');
                showProToast(
                    isRevealed ? t('pro_toast_unlocked') : t('pro_toast_hidden'),
                    isRevealed
                );
            }, pressDuration);
        });

        ['pointerup', 'pointerleave', 'pointercancel'].forEach((eventName) => {
            triggerEl.addEventListener(eventName, clearPressState);
        });

        triggerEl.addEventListener('click', (event) => {
            // 長按完成後瀏覽器可能補送 click，避免重複切換或計入連點。
            if (longPressTriggered) {
                longPressTriggered = false;
                event.preventDefault();
                return;
            }

            tapCount += 1;
            clearTimeout(tapTimer);

            if (tapCount >= 3) {
                tapCount = 0;
                const isRevealed = !switchBox.classList.contains('revealed');
                setSwitchRevealed(isRevealed);
                if (navigator.vibrate) navigator.vibrate(25);
                playProSound(isRevealed ? 'unlock' : 'hide');
                showProToast(
                    isRevealed ? t('pro_toast_unlocked') : t('pro_toast_hidden'),
                    isRevealed
                );
            } else {
                tapTimer = setTimeout(() => {
                    tapCount = 0;
                }, 800);
            }
        });

        proToggle.addEventListener('change', (e) => {
            const isPro = e.target.checked;
            applyProMode(isPro, true);
            playProSound(isPro ? 'on' : 'off');
            showProToast(
                isPro ? t('pro_toast_on') : t('pro_toast_off'),
                isPro
            );
        });
    }

    function toggleSection(contentId, iconId) {
        const content = document.getElementById(contentId);
        const icon = document.getElementById(iconId);
        if (!content) return;
        const willOpen = content.style.display === 'none';
        content.style.display = willOpen ? 'block' : 'none';
        if (icon) icon.style.transform = willOpen ? 'rotate(0deg)' : 'rotate(-90deg)';
        document.querySelectorAll(`[data-toggle-content="${contentId}"]`).forEach((el) => {
            el.setAttribute('aria-expanded', String(willOpen));
        });
    }

    function initCollapsibleAccessibility() {
        document.querySelectorAll('[data-action="toggle-section"]').forEach((el) => {
            const contentId = el.dataset.toggleContent;
            if (!contentId) return;
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.setAttribute('aria-controls', contentId);
            const content = document.getElementById(contentId);
            el.setAttribute('aria-expanded', String(content?.style.display !== 'none'));
        });
    }

    function initDelegatedEvents() {
        const calendar = document.getElementById('calendarView');
        calendar?.addEventListener('click', (event) => {
            const cell = event.target.closest('.calendar-cell[data-date]');
            if (cell) handleCellClick(cell.dataset.date);
        });
        calendar?.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const cell = event.target.closest('.calendar-cell[data-date]');
            if (!cell) return;
            event.preventDefault();
            handleCellClick(cell.dataset.date);
        });

        const chart = document.getElementById('chartBars');
        const openChartMonth = (event) => {
            const bar = event.target.closest('.bar-group[data-month]');
            if (!bar) return;
            document.getElementById('filterMonth').value = bar.dataset.month;
            onMonthChange();
        };
        chart?.addEventListener('click', openChartMonth);
        chart?.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openChartMonth(event);
        });

        const tbody = document.getElementById('recordTableBody');
        tbody?.addEventListener('change', (event) => {
            const input = event.target.closest('.inline-hour-edit[data-record-id]');
            if (input) updateRecordHours(Number(input.dataset.recordId), input.value);
        });
        tbody?.addEventListener('click', (event) => {
            const button = event.target.closest('[data-delete-record-id]');
            if (button) deleteRecord(Number(button.dataset.deleteRecordId));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const header = event.target.closest?.('[data-toggle-content]');
            if (!header || event.target !== header) return;
            event.preventDefault();
            toggleSection(header.dataset.toggleContent, header.dataset.toggleIcon);
        });
    }


    function initStaticEventBindings() {
        const clickActions = {
            'toggle-lang': () => toggleLang(),
            'toggle-dark': () => toggleDarkMode(),
            'reset-incentive': () => resetIncentiveConfig(),
            'quick-add': () => triggerQuickAdd(),
            'quick-delete': () => deleteQuickSelectedOvertime(),
            'add-allowance': () => { addAllowanceItemUI('', 0); onConfigInputChange(); },
            'add-deduction': () => { addDeductionItemUI('', 0, false); onConfigInputChange(); },
            'add-record': () => addRecord(),
            'quick-sound-test': () => QuickSoundModule.play(),
            'quick-sound-upload': () => document.getElementById('quickSoundInput')?.click(),
            'quick-sound-reset': () => QuickSoundModule.reset(),
            'export-data': () => exportData(),
            'clear-memory': () => clearMemory()
        };

        document.addEventListener('click', (event) => {
            const el = event.target.closest?.('[data-action]');
            if (!el) return;
            const action = el.dataset.action;
            if (action === 'toggle-section') {
                // The quick-add switch sits inside its collapsible header.
                if (event.target.closest('[data-stop-toggle]')) return;
                toggleSection(el.dataset.toggleContent, el.dataset.toggleIcon);
                return;
            }
            if (action === 'set-main-type') {
                setMainType(el.dataset.mainType);
                return;
            }
            clickActions[action]?.();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const el = event.target.closest?.('[data-action="set-main-type"]');
            if (!el || event.target !== el) return;
            event.preventDefault();
            setMainType(el.dataset.mainType);
        });

        const changeActions = {
            'save-memory': () => saveMemory(),
            'month': () => onMonthChange(),
            'config': () => onConfigInputChange(),
            'incentive-feature': () => onIncentiveFeatureToggle(),
            'incentive-config': () => onIncentiveConfigChange(),
            'calendar-edit': () => updateUI(),
            'main-type': () => onMainTypeToggle(),
            'record-date': () => onDateChange(),
            'record-subtype': () => updateDefaultHours(),
            'quick-setting': () => onQuickAddSettingChange()
        };
        document.addEventListener('change', (event) => {
            const el = event.target.closest?.('[data-change]');
            if (!el) return;
            if (el.dataset.change === 'import-data') {
                importData(event);
                return;
            }
            changeActions[el.dataset.change]?.();
        });

        const inputActions = {
            'incentive-config': () => onIncentiveConfigChange(),
            'config': () => onConfigInputChange(),
            'rates': () => saveGlobalRates(),
            'quick-preview': () => updateQuickAddPreview(),
            'quick-setting': () => onQuickAddSettingChange()
        };
        document.addEventListener('input', (event) => {
            const el = event.target.closest?.('[data-input]');
            if (!el) return;
            inputActions[el.dataset.input]?.();
        });
    }

    function initApp() {
        initProModeEasterEgg();
        initCollapsibleAccessibility();
        initDelegatedEvents();
        initStaticEventBindings();
        loadMemory();
        loadIncentiveConfigToUI();
        document.getElementById('recordDate').value = todayLocalStr();
        buildMonthDropdown();
        document.getElementById('filterMonth').value = getSalaryMonth(todayLocalStr());
        // 初始化只翻譯靜態文字一次，避免 applyTranslations 再重建月份與表單。
        applyTranslations({ refreshData: false });
        toggleRecordType();
        onMonthChange();
        syncQuickAddUI();
        if (typeof QuickSoundModule !== 'undefined') QuickSoundModule.refreshStatus();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp, { once: true });
    } else {
        // 等整份 script 執行完再初始化，避免後段模組仍在 TDZ。
        queueMicrotask(initApp);
    }

    function buildMonthDropdown() {
        const filterSelect = document.getElementById('filterMonth');
        if (!filterSelect) return;
        const currentValue = filterSelect.value;
        const months = new Set();
        const currentYear = new Date().getFullYear();
        for (let y = currentYear - 1; y <= currentYear + 1; y++) {
            for (let m = 1; m <= 12; m++) {
                months.add(`${y}-${String(m).padStart(2, '0')}`);
            }
        }
        // 舊資料與未來紀錄不因跨年而從選單消失。
        Object.keys(monthlyConfigs).forEach((month) => {
            if (isValidMonthStr(month)) months.add(month);
        });
        records.forEach((record) => {
            if (isValidMonthStr(record.salaryMonth)) months.add(record.salaryMonth);
        });
        if (isValidMonthStr(currentValue)) months.add(currentValue);

        const fragment = document.createDocumentFragment();
        [...months].sort().forEach((month) => {
            const [year, monthNumber] = month.split('-');
            const option = document.createElement('option');
            option.value = month;
            option.textContent = i18n[currentLang].month_format(year, monthNumber);
            fragment.appendChild(option);
        });
        filterSelect.replaceChildren(fragment);
        if (months.has(currentValue)) filterSelect.value = currentValue;
    }

    function collectSettings() {
        return {
            appTitle: document.getElementById('appTitle')?.value || '',
            rate_wd1: document.getElementById('rate_wd1')?.value,
            rate_wd2: document.getElementById('rate_wd2')?.value,
            rate_rst1: document.getElementById('rate_rst1')?.value,
            rate_rst2: document.getElementById('rate_rst2')?.value,
            rate_rst3: document.getElementById('rate_rst3')?.value,
            rate_hol: document.getElementById('rate_hol')?.value,
            quickAddEnabled: document.getElementById('toggleQuickAdd')?.checked || false,
            quickAddLabel: document.getElementById('inputQuickAddName')?.value || ''
        };
    }

    function exportData() {
        flushScheduledSave();
        const dataObj = {
            settings: collectSettings(),
            monthlyConfigs,
            records,
            incentiveConfig,
            proMode: isProMode(),
            darkMode: isDarkMode(),
            userName: document.getElementById('userNameInput')?.value
                ?? localStorage.getItem('profile_user_name')
                ?? '',
            lang: currentLang
        };
        const blob = new Blob([JSON.stringify(dataObj)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SalaryBackup_${todayLocalStr()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 0);
    }

    async function importData(event) {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            alert(t('alert_format_err'));
            return;
        }
        try {
            const raw = JSON.parse(await file.text());
            const normalized = normalizeBackupData(raw);
            if (!normalized) {
                alert(t('alert_format_err'));
                return;
            }
            cancelScheduledSave();
            if (!safeLocalStorageSet(STORAGE_KEY, JSON.stringify(normalized), true)) return;
            if (typeof raw.proMode === 'boolean') {
                safeLocalStorageSet(PRO_STORAGE_KEY, raw.proMode ? '1' : '0');
            }
            if (typeof raw.darkMode === 'boolean') {
                safeLocalStorageSet(DARK_STORAGE_KEY, raw.darkMode ? '1' : '0');
            }
            if (typeof raw.userName === 'string') {
                safeLocalStorageSet('profile_user_name', raw.userName.slice(0, 16));
            }
            if (SUPPORTED_LANGS.includes(raw.lang)) {
                safeLocalStorageSet('salaryAppLang', raw.lang);
            }
            alert(t('alert_sync_ok'));
            location.reload();
        } catch (err) {
            console.error('Import failed:', err);
            alert(t('alert_read_err'));
        }
    }

    function getSalaryMonth(dateString) {
        const date = parseLocalDate(dateString);
        if (!date) return '';
        let year = date.getFullYear();
        let month = date.getMonth() + 1;
        if (date.getDate() >= 26) {
            month += 1;
            if (month > 12) {
                month = 1;
                year += 1;
            }
        }
        return `${year}-${String(month).padStart(2, '0')}`;
    }

    function loadMemory() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return false;
        try {
            const normalized = normalizeBackupData(JSON.parse(saved));
            if (!normalized) throw new Error('Invalid saved data shape');
            const { settings } = normalized;
            document.getElementById('appTitle').value = settings.appTitle || t('sys_title');
            document.getElementById('rate_wd1').value = settings.rate_wd1;
            document.getElementById('rate_wd2').value = settings.rate_wd2;
            document.getElementById('rate_rst1').value = settings.rate_rst1;
            document.getElementById('rate_rst2').value = settings.rate_rst2;
            document.getElementById('rate_rst3').value = settings.rate_rst3;
            document.getElementById('rate_hol').value = settings.rate_hol;
            document.getElementById('toggleQuickAdd').checked = settings.quickAddEnabled;
            document.getElementById('inputQuickAddName').value = settings.quickAddLabel;

            records = normalized.records;
            monthlyConfigs = normalized.monthlyConfigs;
            incentiveConfig = normalized.incentiveConfig;

            if (Object.keys(monthlyConfigs).length === 0) {
                const todayMonth = getSalaryMonth(todayLocalStr());
                monthlyConfigs[todayMonth] = sanitizeConfig({
                    baseSalary: settings.baseSalary,
                    allowances: normalized.allowances || [],
                    deductions: normalized.deductions
                });
            }
            invalidateConfigCache();
            invalidateRatesCache();
            return true;
        } catch (err) {
            console.error('Local storage load failed:', err);
            return false;
        }
    }

    function saveMemory() {
        cancelScheduledSave();
        const data = {
            settings: collectSettings(),
            monthlyConfigs,
            records,
            incentiveConfig
        };
        const saved = safeLocalStorageSet(STORAGE_KEY, JSON.stringify(data), true);
        invalidateConfigCache();
        return saved;
    }

    function saveGlobalRates() {
        invalidateRatesCache();
        scheduleSaveMemory();
        updateUI();
    }

    async function clearMemory() {
        if (!confirm(t('alert_clear'))) return;
        cancelScheduledSave();
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(PRO_STORAGE_KEY);
        localStorage.removeItem(DARK_STORAGE_KEY);
        localStorage.removeItem(PRO_REVEALED_KEY);
        localStorage.removeItem('profile_user_name');
        localStorage.removeItem('salaryAppLang');
        try { await ProfileAvatarModule.clearAll(); } catch (err) {}
        try { await QuickSoundModule.clearAll(); } catch (err) {}
        location.reload();
    }

    function getNextDate(dateStr) {
        const date = parseLocalDate(dateStr);
        if (!date) return '';
        date.setDate(date.getDate() + 1);
        return formatLocalDate(date);
    }

    function getPrevMonthStr(monthStr) {
        if (!isValidMonthStr(monthStr)) return '';
        const [year, month] = monthStr.split('-').map(Number);
        const previous = new Date(year, month - 2, 1);
        return `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, '0')}`;
    }

    function getConfigForMonth(targetMonth) {
        if (monthlyConfigs[targetMonth]) {
            return sanitizeConfig(monthlyConfigs[targetMonth]);
        }
        const fallbackMonth = Object.keys(monthlyConfigs)
            .filter((month) => isValidMonthStr(month) && month < targetMonth)
            .sort()
            .at(-1);
        return fallbackMonth
            ? sanitizeConfig(monthlyConfigs[fallbackMonth])
            : sanitizeConfig({ baseSalary: 30000 });
    }

    function getCachedConfigForMonth(targetMonth) {
        if (!configCache.has(targetMonth)) {
            configCache.set(targetMonth, getConfigForMonth(targetMonth));
        }
        return configCache.get(targetMonth);
    }

    function isMonthCompleted(monthStr) {
        const range = getCycleRange(monthStr, getCachedConfigForMonth(monthStr));
        if (!range) return false;
        const end = new Date(range.endD);
        end.setHours(23, 59, 59, 999);
        return new Date() > end;
    }

    function getLatestCompletedMonthStr() {
        const baseMonthStr = getSalaryMonth(todayLocalStr());
        if (isMonthCompleted(baseMonthStr)) return baseMonthStr;
        let cursor = baseMonthStr;
        for (let i = 0; i < 6; i++) {
            cursor = getPrevMonthStr(cursor);
            if (isMonthCompleted(cursor)) return cursor;
        }
        return getPrevMonthStr(getPrevMonthStr(baseMonthStr));
    }

    function resolveDayType(dateStr, targetMonth) {
        const salaryMonth = targetMonth || getSalaryMonth(dateStr);
        const config = getCachedConfigForMonth(salaryMonth);
        if (config.customDays?.[dateStr]) return config.customDays[dateStr];
        if (taiwanNationalHolidaySet.has(dateStr)) return 'nationalHoliday';

        const date = parseLocalDate(dateStr);
        if (!date) return 'workday';
        const rule = shiftRules[config.shiftType] || shiftRules.A;
        const dayOfWeek = date.getDay();
        if (dayOfWeek === rule.rest) return 'restday';
        if (dayOfWeek === rule.regular) return 'regularHoliday';
        return 'workday';
    }

    function mapDtToName(dt) {
        if (dt === 'restday') return '休假日';
        if (dt === 'regularHoliday') return '例假日';
        if (dt === 'nationalHoliday') return '國定假日';
        if (dt === 'typhoon') return '颱風假';
        return '平日'; 
    }

    function onMonthChange() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const config = getConfigForMonth(selectedMonth);
        
        document.getElementById('cycleStart').value = config.cycleStart;
        document.getElementById('cycleEnd').value = config.cycleEnd;
        document.getElementById('baseSalary').value = config.baseSalary;
        document.getElementById('monthNightMode').checked = config.isNightShiftMode;
        document.getElementById('nightShiftAllowance').value = config.nightShiftAllowance;
        document.getElementById('shiftType').value = config.shiftType;
        
        document.getElementById('nightAllowanceWrapper').style.display = config.isNightShiftMode ? 'block' : 'none';

        const allowanceList = document.getElementById('allowanceList');
        const allowanceFragment = document.createDocumentFragment();
        config.allowances.forEach((a) => addAllowanceItemUI(a.name, a.amount, allowanceFragment));
        allowanceList.replaceChildren(allowanceFragment);

        const deductionList = document.getElementById('deductionList');
        const deductionFragment = document.createDocumentFragment();
        config.deductions.forEach((d) => addDeductionItemUI(d.name, d.amount, d.isDefault, deductionFragment));
        deductionList.replaceChildren(deductionFragment);

        calculateBaseAndRate();
    }

    function createDynamicRow({ name, amount, placeholder, amountClass, isDefault = false }) {
        const row = document.createElement('div');
        row.className = 'dynamic-row';

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = placeholder;
        nameInput.value = isDefault ? (t(defDeductKeys[name]) || name || '') : (name || '');
        if (isDefault) {
            nameInput.disabled = true;
            nameInput.style.background = '#eee';
            nameInput.dataset.internal = name || '';
        } else {
            nameInput.addEventListener('input', onConfigInputChange);
        }

        const amountInput = document.createElement('input');
        amountInput.type = 'number';
        amountInput.className = amountClass;
        amountInput.value = amount ?? 0;
        amountInput.addEventListener('input', onConfigInputChange);

        row.append(nameInput, amountInput);
        if (!isDefault) {
            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'btn-small-del';
            deleteButton.textContent = t('del');
            deleteButton.addEventListener('click', () => {
                row.remove();
                onConfigInputChange();
            });
            row.appendChild(deleteButton);
        }
        return row;
    }

    function addAllowanceItemUI(name, amount, parent = document.getElementById('allowanceList')) {
        parent?.appendChild(createDynamicRow({ name, amount, placeholder: t('allowance_ph'), amountClass: 'allowance-amount' }));
    }

    function addDeductionItemUI(name, amount, isDefault, parent = document.getElementById('deductionList')) {
        parent?.appendChild(createDynamicRow({
            name,
            amount,
            placeholder: t('deduction_ph'),
            amountClass: 'deduct-amount',
            isDefault: isDefault === true
        }));
    }

    function onConfigInputChange() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const previousConfig = monthlyConfigs[selectedMonth] || getConfigForMonth(selectedMonth);
        const cycleStartInput = parseInt(document.getElementById('cycleStart').value, 10);
        const cycleEndInput = parseInt(document.getElementById('cycleEnd').value, 10);
        const cycleStart = Number.isFinite(cycleStartInput)
            ? clampNumber(cycleStartInput, 1, 31)
            : previousConfig.cycleStart;
        const cycleEnd = Number.isFinite(cycleEndInput)
            ? clampNumber(cycleEndInput, 1, 31)
            : previousConfig.cycleEnd;
        const baseSalary = document.getElementById('baseSalary').value;
        const isNightShiftMode = document.getElementById('monthNightMode').checked;
        const nightShiftAllowance = document.getElementById('nightShiftAllowance').value;
        const shiftType = document.getElementById('shiftType').value;
        
        document.getElementById('nightAllowanceWrapper').style.display = isNightShiftMode ? 'block' : 'none';

        const allowances = [];
        document.querySelectorAll('#allowanceList .dynamic-row').forEach(row => {
            const inputs = row.querySelectorAll('input');
            allowances.push({ name: inputs[0].value, amount: inputs[1].value });
        });
        
        const deductions = [];
        document.querySelectorAll('#deductionList .dynamic-row').forEach(row => {
            const inputs = row.querySelectorAll('input');
            const isDefault = inputs[0].disabled;
            const saveName = isDefault ? inputs[0].getAttribute('data-internal') : inputs[0].value;
            deductions.push({ name: saveName, amount: inputs[1].value, isDefault: isDefault });
        });

        const customDays = { ...(previousConfig.customDays || {}) };

        monthlyConfigs[selectedMonth] = { cycleStart, cycleEnd, baseSalary, isNightShiftMode, nightShiftAllowance, shiftType, customDays, allowances, deductions };
        scheduleSaveMemory();
        calculateBaseAndRate();
    }

    function formatNumber(num) {
        const value = toFiniteNumber(num, 0);
        const rounded = Number.isInteger(value) ? value : parseFloat(value.toFixed(3));
        return rounded.toLocaleString('en-US', { maximumFractionDigits: 3 });
    }
    
    function getMonthlyStats(monthStr) {
        const config = getCachedConfigForMonth(monthStr);
        const range = getCycleRange(monthStr, config);
        const empty = {
            salary: 0, otHours: 0, weekdayOTHours: 0, restdayOTHours: 0,
            totalOTPay: 0, totalLeaveDeduct: 0, attendanceCount: 0,
            nightAllowanceTotal: 0, monthTotalBase: 0, totalAllowance: 0,
            fixedDeductions: 0, filteredRecords: [], recordImpacts: new Map(),
            config, startD: null, endD: null
        };
        if (!range) return empty;

        const { startD, endD, startStr, endStr } = range;
        const filteredRecords = records
            .filter((record) => record.date >= startStr && record.date <= endStr)
            .sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id);

        const recordsByDate = new Map();
        filteredRecords.forEach((record) => {
            if (!recordsByDate.has(record.date)) recordsByDate.set(record.date, []);
            recordsByDate.get(record.date).push(record);
        });

        let attendanceCount = 0;
        for (let cursor = new Date(startD); cursor <= endD; cursor.setDate(cursor.getDate() + 1)) {
            const dateStr = formatLocalDate(cursor);
            const dayType = resolveDayType(dateStr, monthStr);
            const dayRecords = recordsByDate.get(dateStr) || [];
            const hasOvertime = dayRecords.some((r) => r.mainType === '加班' && r.hours > 0);
            const leaveHours = dayRecords
                .filter((r) => r.mainType === '請假')
                .reduce((sum, r) => sum + toFiniteNumber(r.hours), 0);
            const attended = dayType === 'workday'
                ? leaveHours < 8 || hasOvertime
                : hasOvertime;
            if (attended) attendanceCount += 1;
        }

        let totalOTPay = 0;
        let totalOTHours = 0;
        let weekdayOTHours = 0;
        let restdayOTHours = 0;
        let totalLeaveDeduct = 0;
        const recordImpacts = new Map();

        filteredRecords.forEach((record) => {
            const impact = calculateSingleImpact(record, monthStr);
            recordImpacts.set(record, impact);
            if (record.mainType === '加班') {
                totalOTPay += impact;
                totalOTHours += toFiniteNumber(record.hours);
                if (getEffectiveOtSubType(record, monthStr) === '工作日') {
                    weekdayOTHours += toFiniteNumber(record.hours);
                } else {
                    restdayOTHours += toFiniteNumber(record.hours);
                }
            } else {
                totalLeaveDeduct += Math.abs(impact);
            }
        });

        const base = toFiniteNumber(config.baseSalary);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const fixedDeductions = config.deductions.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const nightAllowanceTotal = config.isNightShiftMode
            ? attendanceCount * toFiniteNumber(config.nightShiftAllowance)
            : 0;
        const monthTotalBase = base + totalAllowance;
        const salary = monthTotalBase + totalOTPay + nightAllowanceTotal -
            totalLeaveDeduct - fixedDeductions;

        return {
            salary, otHours: totalOTHours, weekdayOTHours, restdayOTHours,
            totalOTPay, totalLeaveDeduct, attendanceCount, nightAllowanceTotal,
            monthTotalBase, totalAllowance, fixedDeductions, filteredRecords,
            recordImpacts, config, startD, endD
        };
    }

    function getTrendStatus(currentVal, prevVal) {
        if (prevVal === null) return 'flat';
        let diff = currentVal - prevVal;
        if (diff > 0) return 'up';
        if (diff < 0) return 'down';
        return 'flat';
    }

    function buildTrendHTML(currentVal, prevVal, otHours, otBreakdown = null) {
        let diffStr = '';
        let cardClass = getTrendStatus(currentVal, prevVal);
        
        if (prevVal === null) {
            diffStr = t('trend_no_data');
        } else {
            let diff = currentVal - prevVal;
            if (diff > 0) {
                let pct = prevVal === 0 ? '' : ` (+${((diff/prevVal)*100).toFixed(1)}%)`;
                diffStr = `▲ ${t('trend_up')} $ ${diff.toLocaleString('en-US')}${pct}`;
            } else if (diff < 0) {
                let pct = prevVal === 0 ? '' : ` (${((diff/prevVal)*100).toFixed(1)}%)`;
                diffStr = `▼ ${t('trend_down')} $ ${Math.abs(diff).toLocaleString('en-US')}${pct}`;
            } else {
                diffStr = t('trend_flat');
            }
        }
        
        let otStr = otHours > 0 ? `<div class="trend-indicator-ot">${t('top_ot_hours')}${otHours} hrs</div>` : '';
        let breakdownStr = '';
        if (otBreakdown && otHours > 0) {
            breakdownStr = `
                <div class="trend-indicator-ot-detail">
                    <div class="ot-weekday">${t('weekday_ot_hours')}${otBreakdown.weekday} hrs</div>
                    <div class="ot-restday">${t('restday_ot_hours')}${otBreakdown.restday} hrs</div>
                </div>
            `;
        }
        return `<div class="trend-indicator-sub ${cardClass}"><div>${diffStr}</div>${otStr}${breakdownStr}</div>`;
    }

    function renderTrendChart(selectedMonth, currentStats = null) {
        const targetMonthStr = selectedMonth || getSalaryMonth(todayLocalStr());
        if (!isValidMonthStr(targetMonthStr)) return;
        const proEnabled = isProMode();
        const statsCache = new Map();
        const statsFor = (month) => {
            if (month === targetMonthStr && currentStats) return currentStats;
            if (!statsCache.has(month)) statsCache.set(month, getMonthlyStats(month));
            return statsCache.get(month);
        };
        const hasData = (month) => monthlyConfigs[month] !== undefined ||
            records.some((record) => record.salaryMonth === month);
        const previousSalary = (month) => {
            const previousMonth = getPrevMonthStr(month);
            return hasData(previousMonth) ? statsFor(previousMonth).salary : null;
        };

        const statsCurrent = statsFor(targetMonthStr);
        const prevSalary1 = previousSalary(targetMonthStr);
        const currentTrendStatus = getTrendStatus(statsCurrent.salary, prevSalary1);
        const showIncentiveDetails = proEnabled && incentiveConfig.enabled !== false;
        const trendHTML1 = buildTrendHTML(
            statsCurrent.salary,
            prevSalary1,
            statsCurrent.otHours,
            showIncentiveDetails
                ? { weekday: statsCurrent.weekdayOTHours, restday: statsCurrent.restdayOTHours }
                : null
        );

        document.getElementById('currentMonthKpiCard').innerHTML = `
            <div class="trend-indicator-card">
                <div class="trend-indicator-title">${escapeHtml(t('est_total_income_current'))}</div>
                <div class="trend-indicator-value ${currentTrendStatus}">$ ${statsCurrent.salary.toLocaleString('en-US')}</div>
                ${trendHTML1}
            </div>
        `;

        if (!proEnabled) return;

        const latestCompleted = getLatestCompletedMonthStr();
        const rightCardMonth = isMonthCompleted(targetMonthStr) ? targetMonthStr : latestCompleted;
        const statsRight = statsFor(rightCardMonth);
        const trendHTML2 = buildTrendHTML(
            statsRight.salary,
            previousSalary(rightCardMonth),
            statsRight.otHours
        );
        const rightMonthNumber = Number(rightCardMonth.split('-')[1]);
        const rightTitle = currentLang === 'zh'
            ? `${rightMonthNumber}月${t('est_total_income_selected')}`
            : `${t('est_total_income_selected')} (Tháng ${rightMonthNumber})`;

        document.getElementById('trendIndicatorCards').innerHTML = `
            <div class="trend-indicator-card">
                <div class="trend-indicator-title">${escapeHtml(rightTitle)}</div>
                <div class="trend-indicator-value">$ ${statsRight.salary.toLocaleString('en-US')}</div>
                ${trendHTML2}
            </div>
        `;

        const [latestYear, latestMonth] = latestCompleted.split('-').map(Number);
        const months = Array.from({ length: 6 }, (_, index) => {
            const date = new Date(latestYear, latestMonth - 6 + index, 1);
            return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        });
        const data = months.map((month) => {
            const monthHasData = hasData(month);
            const monthNumber = Number(month.split('-')[1]);
            return {
                month,
                label: currentLang === 'zh' ? `${monthNumber}月` : `Tháng ${monthNumber}`,
                value: monthHasData ? statsFor(month).salary : 0,
                hasData: monthHasData
            };
        });
        const maxValue = Math.max(...data.map((item) => Math.max(item.value, 0)), 1000);
        const activeMonth = isMonthCompleted(targetMonthStr) ? targetMonthStr : latestCompleted;

        document.getElementById('chartBars').innerHTML = data.map((item) => {
            const height = item.hasData ? clampNumber((item.value / maxValue) * 100, 0, 100) : 0;
            const valueDisplay = item.hasData ? `$${item.value.toLocaleString('en-US')}` : '-';
            return `
                <div class="bar-group" data-month="${item.month}" role="button" tabindex="0" aria-label="${escapeHtml(item.month)} ${escapeHtml(valueDisplay)}">
                    <div class="bar ${item.month === activeMonth ? 'active' : ''}" style="height: ${height}%;">
                        <div class="bar-val">${escapeHtml(valueDisplay)}</div>
                    </div>
                    <div class="chart-label">${escapeHtml(item.label)}</div>
                </div>
            `;
        }).join('');
    }

    function calculateBaseAndRate() {
        const selectedMonth = document.getElementById('filterMonth').value;
        const config = getCachedConfigForMonth(selectedMonth);
        const base = toFiniteNumber(config.baseSalary);
        const nightAllowance = toFiniteNumber(config.nightShiftAllowance);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const calculatedTotalBase = base + totalAllowance;
        const hourlyRate = calculatedTotalBase / 240;
        const nightHourlyRate = hourlyRate + nightAllowance / 8;

        document.getElementById('totalBaseDisplay').textContent = formatNumber(calculatedTotalBase);
        document.getElementById('hourlyRateDisplay').textContent = formatNumber(hourlyRate);
        document.getElementById('nightRateDisplayWrapper').style.display =
            config.isNightShiftMode ? 'flex' : 'none';
        document.getElementById('nightHourlyRateDisplay').textContent = formatNumber(nightHourlyRate);

        // 同步日期類型與夜班颱風拆分欄位，但保留已輸入時數。
        onDateChange({ preserveHours: true, updatePreview: false });
        updateUI();
    }

    function onDateChange(options = {}) {
        const preserveHours = options.preserveHours === true;
        const mainTypeEl = document.querySelector('input[name="mainType"]:checked');
        if (!mainTypeEl) return;
        const mainType = mainTypeEl.value;
        const dateStr = document.getElementById('recordDate').value;
        const subTypeSelect = document.getElementById('recordSubType');
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const hoursLabel = document.getElementById('hoursLabel');
        const grid = document.getElementById('dailyInputGrid');
        
        const selectedMonth = document.getElementById('filterMonth').value;

        if (mainType === '加班' && dateStr) {
            const dt = resolveDayType(dateStr, selectedMonth);
            
            if (isNightMode && dt === 'typhoon') {
                subTypeSelect.value = '颱風假';
                hoursLabel.innerText = t('typhoon_ot_hours');
                
                if (!grid.classList.contains('split-mode') && !preserveHours) {
                    document.getElementById('recordHours').value = 3.5;
                    document.getElementById('splitRecordHours').value = 2.5;
                }
                splitWrapper.style.display = 'block';
                grid.classList.add('split-mode');
            } else {
                if (dt === 'restday') subTypeSelect.value = '休假日';
                else if (dt === 'regularHoliday') subTypeSelect.value = '例假日';
                else if (dt === 'nationalHoliday') subTypeSelect.value = '國定假日';
                else if (dt === 'typhoon') subTypeSelect.value = '颱風假';
                else subTypeSelect.value = '工作日';

                hoursLabel.innerText = t('ext_ot_hours');
                splitWrapper.style.display = 'none';
                grid.classList.remove('split-mode');
                if (!preserveHours) updateDefaultHours();
            }
        } else {
            splitWrapper.style.display = 'none';
            grid.classList.remove('split-mode');
        }
        if (options.updatePreview !== false) updateQuickAddPreview();
        highlightSelectedCalendarCell(dateStr);
    }

    function updateDefaultHours() {
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        const subType = document.getElementById('recordSubType').value;
        const hoursInput = document.getElementById('recordHours');
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');

        if (mainType === "加班") {
            if (isNightMode && subType === '颱風假' && splitWrapper.style.display === 'block') {
                updateQuickAddPreview();
                return; 
            }
            if (subType === "工作日") hoursInput.value = 2.5;
            else if (subType === "颱風假") hoursInput.value = 8;
            else hoursInput.value = 10.5; 
        } else {
            hoursInput.value = 8; 
        }
        updateQuickAddPreview();
    }

    function syncMainTypeSwitchUI(mainType) {
        const toggleEl = document.getElementById('mainTypeToggle');
        const otLabel = document.querySelector('#mainTypeSwitchBar .mt-ot');
        const leaveLabel = document.querySelector('#mainTypeSwitchBar .mt-leave');
        const isLeave = mainType === '請假';

        if (toggleEl) toggleEl.checked = isLeave;
        if (otLabel) otLabel.classList.toggle('active', !isLeave);
        if (leaveLabel) leaveLabel.classList.toggle('active', isLeave);

        const targetRadio = document.querySelector(`input[name="mainType"][value="${mainType}"]`);
        if (targetRadio) targetRadio.checked = true;
    }

    function setMainType(mainType) {
        const current = document.querySelector('input[name="mainType"]:checked')?.value;
        syncMainTypeSwitchUI(mainType);
        if (current !== mainType) toggleRecordType();
    }

    function onMainTypeToggle() {
        const isLeave = document.getElementById('mainTypeToggle').checked;
        const mainType = isLeave ? '請假' : '加班';
        syncMainTypeSwitchUI(mainType);
        toggleRecordType();
    }

    function toggleRecordType(options = {}) {
        const preserveHours = options.preserveHours === true;
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        const subTypeSelect = document.getElementById('recordSubType');
        const previousSubType = subTypeSelect.value;
        const hoursLabel = document.getElementById('hoursLabel');
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const grid = document.getElementById('dailyInputGrid');

        const buildOptions = (entries) => entries.map(([value, key]) =>
            `<option value="${escapeHtml(value)}" data-i18n="${escapeHtml(key)}">${escapeHtml(t(key))}</option>`
        ).join('');

        if (mainType === '加班') {
            subTypeSelect.innerHTML = buildOptions([
                ['工作日', 'sub_wd'], ['休假日', 'sub_rst'], ['例假日', 'sub_reg'],
                ['國定假日', 'sub_hol'], ['颱風假', 'sub_typhoon']
            ]);
            subTypeSelect.disabled = true;
            const autoOption = document.createElement('option');
            autoOption.text = `(${t('auto_detect')})`;
            autoOption.disabled = true;
            subTypeSelect.add(autoOption, 0);
            hoursLabel.textContent = t('ext_ot_hours');
            if (!preserveHours) document.getElementById('recordHours').value = 0;
            onDateChange({ preserveHours });
        } else {
            subTypeSelect.disabled = false;
            subTypeSelect.innerHTML = buildOptions([
                ['事假', 'sub_pl'], ['病假', 'sub_sl'], ['生理假', 'sub_ml'],
                ['特休', 'sub_al'], ['年假', 'sub_annual']
            ]);
            if (VALID_LEAVE_SUBTYPES.has(previousSubType)) subTypeSelect.value = previousSubType;
            hoursLabel.textContent = t('leave_hours');
            if (!preserveHours) document.getElementById('recordHours').value = 8;
            splitWrapper.style.display = 'none';
            grid.classList.remove('split-mode');
        }
        updateQuickAddPreview();
    }

    function normalizeOtSubType(subType) {
        if (subType === '平日' || subType === '工作日') return '工作日';
        if (subType === '休息日' || subType === '休假日') return '休假日';
        return subType;
    }

    let lastRecordId = 0;
    function nextRecordId() {
        let candidate = Math.max(Date.now(), lastRecordId + 1);
        const usedIds = new Set(records.map((record) => record.id));
        while (usedIds.has(candidate)) candidate += 1;
        lastRecordId = candidate;
        return candidate;
    }

    function upsertOvertimeRecord(dateStr, salaryMonth, subType, hours, fallbackId) {
        const targetKey = normalizeOtSubType(subType);
        const existingIndex = records.findIndex(r =>
            r.date === dateStr &&
            r.mainType === '加班' &&
            normalizeOtSubType(r.subType) === targetKey
        );

        if (existingIndex !== -1) {
            records[existingIndex].hours = hours;
            records[existingIndex].subType = subType;
            records[existingIndex].salaryMonth = salaryMonth;
            return 'updated';
        }

        let recordId = fallbackId;
        const usedIds = new Set(records.map((record) => record.id));
        while (usedIds.has(recordId)) recordId += 1;
        lastRecordId = Math.max(lastRecordId, recordId);
        records.push({
            id: recordId,
            date: dateStr,
            salaryMonth: salaryMonth,
            mainType: '加班',
            subType: subType,
            hours: hours
        });
        return 'added';
    }

    function addRecord() {
        const dateStr = document.getElementById('recordDate').value;
        const mainType = document.querySelector('input[name="mainType"]:checked').value;
        let subType = document.getElementById('recordSubType').value;
        const inputHours = parseFloat(document.getElementById('recordHours').value) || 0;
        const isNightMode = document.getElementById('monthNightMode').checked;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const selectedMonth = document.getElementById('filterMonth').value;

        if (!parseLocalDate(dateStr) || inputHours < 0 || inputHours > 24) {
            alert(t('alert_fill'));
            return false;
        }

        let actionResult = 'added';

        if (mainType === '請假') {
            if (inputHours <= 0) { alert(t('alert_fill')); return false; }
            if (subType === '事假' && Math.abs(inputHours * 2 - Math.round(inputHours * 2)) > 1e-9) {
                alert(t('alert_unit_err'));
                return false;
            }
            const existing = records.find((record) =>
                record.date === dateStr &&
                record.mainType === '請假' &&
                record.subType === subType
            );
            if (existing) {
                existing.hours = inputHours;
                existing.salaryMonth = selectedMonth;
                actionResult = 'updated';
            } else {
                records.push({
                    id: nextRecordId(), date: dateStr, salaryMonth: selectedMonth,
                    mainType: '請假', subType, hours: inputHours
                });
            }
        } else {
            const nowId = nextRecordId();
            const dayType = resolveDayType(dateStr, selectedMonth);

            if (isNightMode && dayType === 'typhoon' && splitWrapper.style.display !== 'none') {
                const splitHours = parseFloat(document.getElementById('splitRecordHours').value) || 0;
                if (splitHours < 0 || splitHours > 24 || (inputHours === 0 && splitHours === 0)) {
                    alert(t('alert_fill'));
                    return false;
                }
                const results = [];
                if (inputHours > 0) {
                    results.push(upsertOvertimeRecord(dateStr, selectedMonth, '颱風假', inputHours, nowId));
                }
                if (splitHours > 0) {
                    const nextDate = getNextDate(dateStr);
                    const nextSubType = mapDtToName(resolveDayType(nextDate, selectedMonth));
                    results.push(upsertOvertimeRecord(dateStr, selectedMonth, nextSubType, splitHours, nowId + 1));
                }
                actionResult = results.includes('updated') ? 'updated' : 'added';
            } else {
                if (subType !== '颱風假') {
                    subType = getEffectiveOtSubType({ date: dateStr, subType }, selectedMonth);
                }
                if (inputHours <= 0) { alert(t('alert_fill')); return false; }
                actionResult = upsertOvertimeRecord(dateStr, selectedMonth, subType, inputHours, nowId);
            }
        }

        saveMemory();
        updateUI();
        return actionResult;
    }

    /* ================= 快速新增加班紀錄模組 (PRO 專屬) ================= */
    function syncQuickAddUI() {
        const toggleEl = document.getElementById('toggleQuickAdd');
        const barEl = document.getElementById('quickAddOvertimeBar');
        const textEl = document.getElementById('quickAddBtnText');
        const nameInput = document.getElementById('inputQuickAddName');
        if (!toggleEl || !barEl || !textEl) return;

        const isEnabled = isProMode() && toggleEl.checked;
        barEl.classList.toggle('hidden', !isEnabled);

        if (!isProMode()) return;

        const customLabel = (nameInput?.value || '').trim();
        textEl.textContent = customLabel || t('quick_add_default');

        updateQuickAddPreview();
    }

    function onQuickAddSettingChange() {
        syncQuickAddUI();
        scheduleSaveMemory();
    }

    function updateQuickAddPreview() {
        if (!isProMode()) return;
        const previewEl = document.getElementById('quickAddPreview');
        const delBtn = document.getElementById('btnQuickDelOvertime');
        if (!previewEl) return;

        const dateStr = document.getElementById('recordDate')?.value || '';
        const mainType = document.querySelector('input[name="mainType"]:checked')?.value || '加班';
        const subTypeVal = document.getElementById('recordSubType')?.value || '';
        const hoursVal = parseFloat(document.getElementById('recordHours')?.value) || 0;
        const splitWrapper = document.getElementById('splitHoursWrapper');
        const splitHoursVal = parseFloat(document.getElementById('splitRecordHours')?.value) || 0;

        // 檢查選中日期是否已有加班紀錄，有才顯示刪除按鈕
        const hasOtOnDate = Boolean(dateStr && records.some(r => r.date === dateStr && r.mainType === '加班'));
        if (delBtn) delBtn.classList.toggle('hidden', !hasOtOnDate);

        if (!dateStr) {
            previewEl.textContent = t('quick_add_preview_empty');
            return;
        }

        const mainLabel = mainType === '加班' ? t('badge_ot') : t('badge_leave');
        const subLabel = t(subtypeKeys[subTypeVal]) || subTypeVal;
        const typeDisplay = subLabel ? `${mainLabel} (${subLabel})` : mainLabel;

        let hoursDisplay = `${hoursVal} hr`;
        if (mainType === '加班' && splitWrapper && splitWrapper.style.display !== 'none') {
            hoursDisplay = `${hoursVal} + ${splitHoursVal} hr`;
        }

        previewEl.innerHTML = `${escapeHtml(t('quick_add_preview_prefix'))}<span class="preview-val">${escapeHtml(dateStr)}</span><span class="preview-sep">｜</span><span class="preview-val">${escapeHtml(typeDisplay)}</span><span class="preview-sep">｜</span><span class="preview-val">${escapeHtml(hoursDisplay)}</span>`;
    }

    function deleteQuickSelectedOvertime() {
        if (!isProMode()) return;
        const dateStr = document.getElementById('recordDate')?.value;
        if (!dateStr) return;

        records = records.filter(r => !(r.date === dateStr && r.mainType === '加班'));
        saveMemory();
        updateUI();
    }

    function triggerQuickAdd() {
        if (!isProMode()) return;
        const result = addRecord();
        if (!result) return;

        QuickSoundModule.play();

        const btnEl = document.getElementById('btnQuickAddOvertime');
        const textEl = document.getElementById('quickAddBtnText');
        if (!btnEl || !textEl) return;

        const customLabel = (document.getElementById('inputQuickAddName')?.value || '').trim();
        const restoreLabel = customLabel || t('quick_add_default');

        btnEl.classList.add('is-triggered');
        textEl.textContent = result === 'updated' ? t('quick_add_updated') : t('quick_add_done');
        setTimeout(() => {
            btnEl.classList.remove('is-triggered');
            textEl.textContent = restoreLabel;
        }, 1000);
    }

    function deleteRecord(id) {
        records = records.filter(r => r.id !== id);
        saveMemory();
        updateUI();
    }
    
    function updateRecordHours(id, newVal) {
        const val = parseFloat(newVal);
        if (!Number.isFinite(val) || val < 0 || val > 24) {
            alert(t('alert_fill'));
            updateUI();
            return;
        }
        const rec = records.find((record) => record.id === id);
        if (rec) {
            rec.hours = val;
            saveMemory();
            updateUI();
        }
    }

    function calculateSingleImpact(record, currentViewMonth) {
        const salaryMonth = currentViewMonth || record.salaryMonth;
        const config = getCachedConfigForMonth(salaryMonth);
        const base = toFiniteNumber(config.baseSalary);
        const nightAllowance = toFiniteNumber(config.nightShiftAllowance);
        const totalAllowance = config.allowances.reduce(
            (sum, item) => sum + toFiniteNumber(item.amount), 0
        );
        const baseHourlyRate = (base + totalAllowance) / 240;
        const hours = clampNumber(toFiniteNumber(record.hours), 0, 24);
        let amount = 0;

        if (record.mainType === '加班') {
            const recordHourlyRate = config.isNightShiftMode
                ? baseHourlyRate + nightAllowance / 8
                : baseHourlyRate;
            const rates = getRates();
            const effectiveSubType = getEffectiveOtSubType(record, salaryMonth);

            if (effectiveSubType === '工作日') {
                amount = hours <= 2
                    ? hours * recordHourlyRate * rates.wd1
                    : (2 * recordHourlyRate * rates.wd1) +
                      ((hours - 2) * recordHourlyRate * rates.wd2);
            } else if (effectiveSubType === '休假日') {
                if (hours <= 2) {
                    amount = hours * recordHourlyRate * rates.rst1;
                } else if (hours <= 8) {
                    amount = (2 * recordHourlyRate * rates.rst1) +
                        ((hours - 2) * recordHourlyRate * rates.rst2);
                } else {
                    amount = (2 * recordHourlyRate * rates.rst1) +
                        (6 * recordHourlyRate * rates.rst2) +
                        ((hours - 8) * recordHourlyRate * rates.rst3);
                }
            } else {
                amount = hours * recordHourlyRate * rates.hol;
            }
            return Math.round(amount);
        }

        if (record.subType === '事假') amount = hours * baseHourlyRate;
        else if (record.subType === '病假' || record.subType === '生理假') {
            amount = hours * baseHourlyRate * 0.5;
        }
        return -Math.round(amount);
    }

    function highlightSelectedCalendarCell(dateStr) {
        document.querySelectorAll('#calendarView .calendar-cell.cal-selected')
            .forEach(el => el.classList.remove('cal-selected'));
        if (!dateStr) return;
        const target = document.querySelector(`#calendarView .calendar-cell[data-date="${dateStr}"]`);
        if (target) target.classList.add('cal-selected');
    }

    function handleCellClick(dateStr) {
        const isEditMode = document.getElementById('calEditMode').checked;

        // 關閉調休編輯模式：帶入日期至第 4 區塊，並同步更新預設時數與快速鍵預覽
        if (!isEditMode) {
            const dateInput = document.getElementById('recordDate');
            if (dateInput) {
                dateInput.value = dateStr;
                onDateChange();
            }
            return;
        }
        
        const selectedMonth = document.getElementById('filterMonth').value;
        const sMonth = selectedMonth; 

        if (!monthlyConfigs[sMonth]) monthlyConfigs[sMonth] = getConfigForMonth(sMonth);
        monthlyConfigs[sMonth].customDays = { ...(monthlyConfigs[sMonth].customDays || {}) };
        
        const currentType = resolveDayType(dateStr, sMonth);
        let nextType = '';
        if (currentType === 'workday') nextType = 'restday';
        else if (currentType === 'restday') nextType = 'regularHoliday';
        else if (currentType === 'regularHoliday') nextType = 'nationalHoliday';
        else if (currentType === 'nationalHoliday') nextType = 'typhoon';
        else if (currentType === 'typhoon') nextType = 'workday';
        
        monthlyConfigs[sMonth].customDays[dateStr] = nextType;
        
        const dummyConfig = JSON.parse(JSON.stringify(monthlyConfigs[sMonth]));
        delete dummyConfig.customDays[dateStr];
        let defaultType = 'workday';
        if (taiwanNationalHolidaySet.has(dateStr)) {
            defaultType = 'nationalHoliday';
        } else {
            const dow = parseLocalDate(dateStr)?.getDay() ?? 0;
            const shift = dummyConfig.shiftType || 'A';
            const rule = shiftRules[shift];
            if (dow === rule.rest) defaultType = 'restday';
            if (dow === rule.regular) defaultType = 'regularHoliday';
        }
        
        if (nextType === defaultType) {
            delete monthlyConfigs[sMonth].customDays[dateStr];
        }
        
        saveMemory();
        updateUI();
        onDateChange(); 
    }

    function renderCalendar(selectedMonthStr, filteredRecords, startD, endD) {
        const recordMap = {};
        filteredRecords.forEach(r => {
            if (!recordMap[r.date]) recordMap[r.date] = [];
            recordMap[r.date].push(r);
        });

        const isEditMode = document.getElementById('calEditMode') ? document.getElementById('calEditMode').checked : false;
        const selectedDate = document.getElementById('recordDate')?.value;

        let html = `<div class="calendar-header">
            <div>${t('sun')}</div><div>${t('mon')}</div><div>${t('tue')}</div><div>${t('wed')}</div>
            <div>${t('thu')}</div><div>${t('fri')}</div><div>${t('sat')}</div>
        </div><div class="calendar-grid">`;

        const visualStartDate = new Date(startD);
        const visualEndDate = new Date(endD.getFullYear(), endD.getMonth() + 1, 0); 

        const startDayOfWeek = visualStartDate.getDay();
        for (let i = 0; i < startDayOfWeek; i++) {
            html += `<div class="calendar-cell cal-out-of-range"></div>`;
        }

        let currentDate = new Date(visualStartDate);
        while (currentDate <= visualEndDate) {
            const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${String(currentDate.getDate()).padStart(2,'0')}`;
            let displayDate = currentDate.getDate();
            if (currentDate.getDate() === 1 || currentDate.getTime() === visualStartDate.getTime()) {
                displayDate = `${currentDate.getMonth()+1}/${currentDate.getDate()}`;
            }

            const dt = resolveDayType(dateStr, selectedMonthStr);
            let badgeHtml = '';
            if (dt === 'restday') badgeHtml = `<span class="dt-badge dt-rest">${t('badge_rest')}</span>`;
            else if (dt === 'regularHoliday') badgeHtml = `<span class="dt-badge dt-regular">${t('badge_regular')}</span>`;
            else if (dt === 'nationalHoliday') badgeHtml = `<span class="dt-badge dt-national">${t('badge_national')}</span>`;
            else if (dt === 'typhoon') badgeHtml = `<span class="dt-badge dt-typhoon">${t('badge_typhoon')}</span>`;

            let recordHtml = '';
            let isNextCycle = currentDate > endD;

            if (!isNextCycle && recordMap[dateStr]) {
                recordMap[dateStr].forEach(r => {
                    if (r.mainType === "加班") {
                        recordHtml += `<div class="calendar-record cal-ot">+${escapeHtml(toFiniteNumber(r.hours))}</div>`;
                    } else {
                        const finalSubType = r.subType || '未知';
                        const abbrev = abbrevMap[currentLang][finalSubType] || finalSubType.substring(0, 1);
                        const isSpecial = (r.subType === "特休" || r.subType === "年假");
                        const hoursDisplay = r.hours < 8 ? `-${r.hours}` : '';
                        recordHtml += `<div class="calendar-record ${isSpecial ? 'cal-leave-special' : 'cal-leave'}">${escapeHtml(abbrev)}${escapeHtml(hoursDisplay)}</div>`;
                    }
                });
            }

            let cellClass = 'calendar-cell';
            if (isEditMode) cellClass += ' edit-mode-on';
            if (isNextCycle) cellClass += ' next-cycle-cell';
            if (dateStr === selectedDate) cellClass += ' cal-selected';

            html += `<div class="${cellClass}" data-date="${dateStr}" role="button" tabindex="0" aria-label="${dateStr}">
                <div class="day-header-wrapper">
                    <div class="calendar-date">${displayDate}</div>
                    ${badgeHtml}
                </div>
                ${recordHtml}
            </div>`;

            currentDate.setDate(currentDate.getDate() + 1);
        }

        const endDayOfWeek = visualEndDate.getDay();
        if (endDayOfWeek !== 6) {
            for (let i = endDayOfWeek + 1; i <= 6; i++) {
                html += `<div class="calendar-cell cal-out-of-range"></div>`;
            }
        }

        html += `</div>`;
        
        const calView = document.getElementById('calendarView');
        if (calView) calView.innerHTML = html;
    }

    function updateUI() {
        try {
            const tbody = document.getElementById('recordTableBody');
            const selectedMonth = document.getElementById('filterMonth').value;
            if (!tbody || !isValidMonthStr(selectedMonth)) return;

            const stats = getMonthlyStats(selectedMonth);
            const {
                config, startD, endD, filteredRecords, recordImpacts,
                totalOTPay, totalLeaveDeduct, attendanceCount,
                nightAllowanceTotal, monthTotalBase, fixedDeductions, salary
            } = stats;
            const isNightMode = config.isNightShiftMode;

            const cycleStartInput = document.getElementById('cycleStart');
            const cycleEndInput = document.getElementById('cycleEnd');
            if (document.activeElement !== cycleStartInput) cycleStartInput.value = config.cycleStart;
            if (document.activeElement !== cycleEndInput) cycleEndInput.value = config.cycleEnd;
            document.getElementById('rangeStartYM').textContent =
                `${startD.getFullYear()}-${String(startD.getMonth() + 1).padStart(2, '0')}-`;
            document.getElementById('rangeEndYM').textContent =
                `${endD.getFullYear()}-${String(endD.getMonth() + 1).padStart(2, '0')}-`;

            const tableTitleEl = document.getElementById('tableTitleText');
            if (tableTitleEl) {
                tableTitleEl.textContent = isNightMode ? `🌙 📅 ${t('table_title')}` : `📅 ${t('table_title')}`;
            }
            document.querySelectorAll('table th').forEach((th) => {
                th.style.backgroundColor = isNightMode ? 'var(--primary-color)' : 'rgba(94, 72, 132, 0.05)';
                th.style.color = isNightMode ? '#fff' : 'var(--dashboard-bg)';
            });

            renderCalendar(selectedMonth, filteredRecords, startD, endD);

            const createHourInput = (record) => {
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'inline-hour-edit';
                input.value = record.hours;
                input.step = '0.5';
                input.min = '0';
                input.max = '24';
                input.dataset.recordId = record.id;
                input.setAttribute('aria-label', t('hours'));
                return input;
            };

            const fragment = document.createDocumentFragment();
            filteredRecords.forEach((record) => {
                const impact = recordImpacts.get(record) || 0;
                const isOvertime = record.mainType === '加班';
                const finalSubType = record.subType || '未知';
                const displaySubType = t(subtypeKeys[finalSubType]) || finalSubType;
                const abbrev = abbrevMap[currentLang][finalSubType] || finalSubType.substring(0, 1);
                const sign = isOvertime ? '+' : '-';

                const row = document.createElement('tr');
                const addCell = (className, text = '') => {
                    const cell = document.createElement('td');
                    if (className) cell.className = className;
                    cell.textContent = text;
                    row.appendChild(cell);
                    return cell;
                };

                addCell('desktop-only', record.date);
                addCell('desktop-only', record.salaryMonth);
                const badgeCell = addCell('desktop-only');
                const badge = document.createElement('span');
                badge.className = isOvertime ? 'badge-ot' : 'badge-leave';
                badge.textContent = isOvertime ? t('badge_ot') : t('badge_leave');
                badgeCell.appendChild(badge);
                addCell('desktop-only', displaySubType);

                const desktopHoursCell = addCell('desktop-only');
                desktopHoursCell.append(createHourInput(record), document.createTextNode(' H'));

                addCell('mobile-only date-col', record.date.substring(5).replace('-', '/'));
                const mobileDetailCell = addCell('mobile-only detail-col');
                const mobileWrapper = document.createElement('div');
                mobileWrapper.className = 'mobile-input-wrapper';
                const mobileLabel = document.createElement('span');
                mobileLabel.textContent = `${abbrev}${sign}`;
                mobileWrapper.append(mobileLabel, createHourInput(record));
                mobileDetailCell.appendChild(mobileWrapper);

                const amountCell = addCell(
                    'amount-col',
                    isOvertime
                        ? `+$${impact.toLocaleString('en-US')}`
                        : `-$${Math.abs(impact).toLocaleString('en-US')}`
                );
                amountCell.style.color = isOvertime
                    ? 'var(--success-color)'
                    : impact === 0 ? '#95a5a6' : 'var(--danger-color)';

                const actionCell = addCell('');
                const deleteButton = document.createElement('button');
                deleteButton.type = 'button';
                deleteButton.className = 'btn-small-del';
                deleteButton.dataset.deleteRecordId = record.id;
                deleteButton.textContent = t('del');
                actionCell.appendChild(deleteButton);

                fragment.appendChild(row);
            });
            tbody.replaceChildren(fragment);

            document.getElementById('dashBase').textContent = `$ ${monthTotalBase.toLocaleString('en-US')}`;
            document.getElementById('dashOT').textContent = `+$ ${totalOTPay.toLocaleString('en-US')}`;
            document.getElementById('dashLeave').textContent = `-$ ${totalLeaveDeduct.toLocaleString('en-US')}`;
            document.getElementById('dashDeduct').textContent = `-$ ${fixedDeductions.toLocaleString('en-US')}`;

            const dashboardEl = document.getElementById('summaryDashboard');
            const nightItem = document.getElementById('dashNightItem');
            dashboardEl.classList.toggle('has-night', isNightMode);
            nightItem.style.display = isNightMode ? 'block' : 'none';
            if (isNightMode) {
                document.getElementById('dashNightTitle').textContent =
                    `${t('dash_night_allow_prefix')} ${attendanceCount} ${t('dash_night_allow_suffix')}`;
                document.getElementById('dashNightAllow').textContent =
                    `+$ ${nightAllowanceTotal.toLocaleString('en-US')}`;
            }
            document.getElementById('dashFinalTitle').textContent =
                t(isNightMode ? 'dash_final_on' : 'dash_final_off');
            document.getElementById('dashFinal').textContent = `$ ${salary.toLocaleString('en-US')}`;

            renderTrendChart(selectedMonth, stats);
            renderIncentiveBonusSection(selectedMonth);
            updateQuickAddPreview();
        } catch (err) {
            console.error('UI Update Failed:', err);
        }
    }

    /* =====================================================================
- 獨立模組：加班激勵獎金引擎 (PRO 專屬，Config-Driven，不影響原本薪資計算)
- ===================================================================== */
    function applyIncentiveVisibility() {
        const sec = document.getElementById('incentiveBonusSection');
        if (sec) {
            sec.style.display = (isProMode() && incentiveConfig.enabled !== false) ? 'block' : 'none';
        }
    }

    function onIncentiveFeatureToggle() {
        const toggleEl = document.getElementById('toggleIncentiveFeature');
        incentiveConfig.enabled = toggleEl ? toggleEl.checked : true;
        saveMemory();
        applyIncentiveVisibility();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderTrendChart(selectedMonth);
        renderIncentiveBonusSection(selectedMonth);
    }

    function loadIncentiveConfigToUI() {
        const toggleEl = document.getElementById('toggleIncentiveFeature');
        if (toggleEl) toggleEl.checked = incentiveConfig.enabled !== false;

        document.getElementById('incCfgMaxLeave').value = incentiveConfig.eligibility.maxLeaveHours;
        document.getElementById('incCfgMinWd').value = incentiveConfig.eligibility.minWeekdayOvertimeHours;
        document.getElementById('incCfgStartDay').value = incentiveConfig.cycle.startDay;
        document.getElementById('incCfgEndDay').value = incentiveConfig.cycle.endDay;

        const excluded = incentiveConfig.eligibility.excludedLeaveTypes || [];
        document.getElementById('incCfgExcludeSpecialLeave').checked = excluded.includes('特休') || excluded.includes('年假');

        for (let i = 0; i < 3; i++) {
            document.getElementById(`incWdH${i}`).value = incentiveConfig.weekdayTiers[i].minHours;
            document.getElementById(`incWdA${i}`).value = incentiveConfig.weekdayTiers[i].amount;
            document.getElementById(`incHolH${i}`).value = incentiveConfig.holidayTiers[i].minHours;
            document.getElementById(`incHolA${i}`).value = incentiveConfig.holidayTiers[i].amount;
        }
        applyIncentiveVisibility();
    }

    function onIncentiveConfigChange() {
        const startDay = Math.min(31, Math.max(1, parseInt(document.getElementById('incCfgStartDay').value) || 26));
        const endDay = Math.min(31, Math.max(1, parseInt(document.getElementById('incCfgEndDay').value) || 25));

        incentiveConfig.cycle.startDay = startDay;
        incentiveConfig.cycle.endDay = endDay;
        incentiveConfig.cycle.startMonthOffset = startDay > 15 ? -1 : 0;

        incentiveConfig.eligibility.maxLeaveHours = parseFloat(document.getElementById('incCfgMaxLeave').value) || 0;
        incentiveConfig.eligibility.minWeekdayOvertimeHours = parseFloat(document.getElementById('incCfgMinWd').value) || 0;

        const excludeSpecial = document.getElementById('incCfgExcludeSpecialLeave').checked;
        incentiveConfig.eligibility.excludedLeaveTypes = excludeSpecial ? ['特休', '年假'] : [];

        for (let i = 0; i < 3; i++) {
            incentiveConfig.weekdayTiers[i] = {
                minHours: parseFloat(document.getElementById(`incWdH${i}`).value) || 0,
                amount: parseFloat(document.getElementById(`incWdA${i}`).value) || 0
            };
            incentiveConfig.holidayTiers[i] = {
                minHours: parseFloat(document.getElementById(`incHolH${i}`).value) || 0,
                amount: parseFloat(document.getElementById(`incHolA${i}`).value) || 0
            };
        }

        scheduleSaveMemory();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderIncentiveBonusSection(selectedMonth);
    }

    function resetIncentiveConfig() {
        if (!confirm(t('inc_cfg_reset_confirm'))) return;
        incentiveConfig = JSON.parse(JSON.stringify(DEFAULT_INCENTIVE_CONFIG));
        loadIncentiveConfigToUI();
        saveMemory();
        const selectedMonth = document.getElementById('filterMonth').value;
        renderTrendChart(selectedMonth);
        renderIncentiveBonusSection(selectedMonth);
    }

    const IncentiveBonusEngine = (() => {
        function formatDateStr(d) {
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        function getCycleRange(monthStr, cycleCfg) {
            const [y, m] = monthStr.split('-').map(Number);
            const offset = cycleCfg.startMonthOffset ?? -1;
            // 保留既有月份位移語意，只修正 29–31 日在短月份溢位到下個月的問題。
            const startD = dateWithClampedDay(y, m - 1 + offset, cycleCfg.startDay);
            const endD = dateWithClampedDay(y, m + offset, cycleCfg.endDay);
            return { startStr: formatDateStr(startD), endStr: formatDateStr(endD) };
        }

        function evaluateTier(hours, tiers) {
            const sorted = [...tiers].sort((a, b) => a.minHours - b.minHours);
            let matched = null;
            let nextTier = null;
            for (const tier of sorted) {
                if (hours >= tier.minHours) matched = tier;
                else { nextTier = tier; break; }
            }
            return {
                amount: matched ? matched.amount : 0,
                nextTier: nextTier ? {
                    minHours: nextTier.minHours,
                    amount: nextTier.amount,
                    hoursNeeded: Number((nextTier.minHours - hours).toFixed(2))
                } : null
            };
        }

        function calculate(normalizedRecords, monthStr, config) {
            const range = getCycleRange(monthStr, config.cycle);

            const stats = normalizedRecords.reduce((acc, rec) => {
                if (rec.workDate >= range.startStr && rec.workDate <= range.endStr) {
                    acc.weekdayOtHours += rec.weekdayOtHours;
                    acc.holidayOtHours += rec.holidayOtHours;
                    acc.leaveHours += rec.leaveHours;
                }
                return acc;
            }, { weekdayOtHours: 0, holidayOtHours: 0, leaveHours: 0 });

            stats.weekdayOtHours = Number(stats.weekdayOtHours.toFixed(2));
            stats.holidayOtHours = Number(stats.holidayOtHours.toFixed(2));
            stats.leaveHours = Number(stats.leaveHours.toFixed(2));

            const passLeave = stats.leaveHours <= config.eligibility.maxLeaveHours;
            const passWeekdayOt = stats.weekdayOtHours >= config.eligibility.minWeekdayOvertimeHours;
            const isEligible = passLeave && passWeekdayOt;

            const wdEval = evaluateTier(stats.weekdayOtHours, config.weekdayTiers);
            const holEval = evaluateTier(stats.holidayOtHours, config.holidayTiers);

            const weekdayBonus = isEligible ? wdEval.amount : 0;
            const holidayBonus = (isEligible || !config.eligibility.applyGateToHolidayBonus) ? holEval.amount : 0;

            return {
                range,
                stats,
                eligibility: { isEligible, passLeave, passWeekdayOt },
                weekday: { hours: stats.weekdayOtHours, bonus: weekdayBonus, potential: wdEval.amount, nextTier: wdEval.nextTier },
                holiday: { hours: stats.holidayOtHours, bonus: holidayBonus, potential: holEval.amount, nextTier: holEval.nextTier },
                totalBonus: weekdayBonus + holidayBonus
            };
        }

        return { calculate, getCycleRange };
    })();

    // Adapter 層：只讀現有 records 與 resolveDayType，轉換為引擎標準格式
    function adaptRecordsForIncentive(rawRecords, selectedMonth, config, range = null) {
        const excluded = config.eligibility.excludedLeaveTypes || [];
        return rawRecords.flatMap((record) => {
            if (range && (record.date < range.startStr || record.date > range.endStr)) return [];
            let weekdayOtHours = 0;
            let holidayOtHours = 0;
            let leaveHours = 0;

            if (record.mainType === '加班') {
                if (getEffectiveOtSubType(record, selectedMonth) === '工作日') {
                    weekdayOtHours = toFiniteNumber(record.hours);
                } else {
                    holidayOtHours = toFiniteNumber(record.hours);
                }
            } else if (record.mainType === '請假' && !excluded.includes(record.subType)) {
                leaveHours = toFiniteNumber(record.hours);
            }
            return [{ workDate: record.date, weekdayOtHours, holidayOtHours, leaveHours }];
        });
    }

    // 渲染獨立獎金區塊 UI（PRO 關閉或功能關閉時直接跳過計算）
    function renderIncentiveBonusSection(selectedMonth) {
        applyIncentiveVisibility();
        if (!isProMode() || incentiveConfig.enabled === false) return;
        if (!selectedMonth) return;
        const incentiveRange = IncentiveBonusEngine.getCycleRange(selectedMonth, incentiveConfig.cycle);
        const normalized = adaptRecordsForIncentive(records, selectedMonth, incentiveConfig, incentiveRange);
        const res = IncentiveBonusEngine.calculate(normalized, selectedMonth, incentiveConfig);
        const cfg = incentiveConfig.eligibility;

        document.getElementById('incPeriodText').innerText = `${res.range.startStr} ~ ${res.range.endStr}`;

        const badge = document.getElementById('incStatusBadge');
        badge.className = `incentive-badge ${res.eligibility.isEligible ? 'pass' : 'fail'}`;
        badge.innerText = res.eligibility.isEligible
            ? `${t('inc_pass')} · NT$ ${res.totalBonus.toLocaleString('en-US')}`
            : t('inc_fail');

        document.getElementById('incGateRow').innerHTML = `
            <span class="gate-pill ${res.eligibility.passLeave ? 'ok' : 'ng'}">
                ${res.eligibility.passLeave ? '✔' : '✖'} ${t('inc_gate_leave')}：${res.stats.leaveHours} / ${cfg.maxLeaveHours}h
            </span>
            <span class="gate-pill ${res.eligibility.passWeekdayOt ? 'ok' : 'ng'}">
                ${res.eligibility.passWeekdayOt ? '✔' : '✖'} ${t('inc_gate_wd')}：${res.stats.weekdayOtHours} / ${cfg.minWeekdayOvertimeHours}h
            </span>
        `;

        const formatSub = (item) => {
            const nextTxt = item.nextTier
                ? i18n[currentLang].inc_next_tier(item.nextTier.hoursNeeded, item.nextTier.amount)
                : t('inc_max_tier');
            const potTxt = (!res.eligibility.isEligible && item.potential > 0)
                ? `<br>${i18n[currentLang].inc_unqualified_potential(item.potential)}`
                : '';
            return `${t('inc_hours_prefix')} ${item.hours}h · ${nextTxt}${potTxt}`;
        };

        document.getElementById('incWeekdayBonus').innerText = `NT$ ${res.weekday.bonus.toLocaleString('en-US')}`;
        document.getElementById('incWeekdaySub').innerHTML = formatSub(res.weekday);

        document.getElementById('incHolidayBonus').innerText = `NT$ ${res.holiday.bonus.toLocaleString('en-US')}`;
        document.getElementById('incHolidaySub').innerHTML = formatSub(res.holiday);

        document.getElementById('incTotalBonus').innerText = `NT$ ${res.totalBonus.toLocaleString('en-US')}`;
    }

    /* =====================================================================
- 獨立模組：個人頭像 (100x100 圖片/短影片 + 拖曳縮放 + IndexedDB 持久化)
- ===================================================================== */
    const ProfileAvatarModule = (() => {
        const DB_NAME = 'SalaryApp_UserProfileDB';
        const STORE_NAME = 'media';
        const MAX_SIZE_MB = 15;

        const profileWidget = document.getElementById('profileWidget');
        const avatarTrigger = document.getElementById('avatarTrigger');
        const avatarDefault = document.getElementById('avatarDefault');
        const avatarImg = document.getElementById('avatarImg');
        const avatarVideo = document.getElementById('avatarVideo');
        const avatarInput = document.getElementById('avatarInput');
        const userNameInput = document.getElementById('userNameInput');
        const avatarMenu = document.getElementById('avatarMenu');

        const cropModal = document.getElementById('cropModal');
        const cropStage = document.getElementById('cropStage');
        const cropImg = document.getElementById('cropImg');
        const cropVideo = document.getElementById('cropVideo');
        const zoomSlider = document.getElementById('zoomSlider');

        let currentRecord = null;
        let currentObjectUrl = null;
        let draftTransform = { x: 0, y: 0, scale: 1 };
        let pendingFile = null;
        let pendingFileType = '';
        let previewUrl = null;

        function openDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(DB_NAME, 1);
                req.onupgradeneeded = (e) => e.target.result.createObjectStore(STORE_NAME);
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => reject(e.target.error);
            });
        }

        async function saveProfileMedia(record) {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                tx.objectStore(STORE_NAME).put(record, 'avatar');
                tx.oncomplete = () => { db.close(); resolve(); };
                tx.onerror = () => { db.close(); reject(tx.error); };
            });
        }

        async function loadProfileMedia() {
            const db = await openDB();
            return new Promise((resolve) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const req = tx.objectStore(STORE_NAME).get('avatar');
                req.onsuccess = () => { db.close(); resolve(req.result || null); };
                req.onerror = () => { db.close(); resolve(null); };
            });
        }

        async function deleteProfileMedia() {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                tx.objectStore(STORE_NAME).delete('avatar');
                tx.oncomplete = () => { db.close(); resolve(); };
                tx.onerror = () => { db.close(); reject(tx.error); };
            });
        }

        function sanitizeTransform(transform = {}) {
            return {
                x: clampNumber(toFiniteNumber(transform.x), -150, 150),
                y: clampNumber(toFiniteNumber(transform.y), -150, 150),
                scale: clampNumber(toFiniteNumber(transform.scale, 1), 1, 3)
            };
        }

        function applyTransformStyle(el, transform) {
            const { x, y, scale } = sanitizeTransform(transform);
            el.style.transform = `translate(${x}%, ${y}%) scale(${scale})`;
        }

        function renderMainAvatar(record) {
            if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);

            if (!record || !(record.blob instanceof Blob)) {
                currentObjectUrl = null;
                avatarTrigger.classList.add('is-empty');
                avatarDefault.style.display = 'flex';
                avatarImg.style.display = 'none';
                avatarImg.removeAttribute('src');
                avatarVideo.style.display = 'none';
                avatarVideo.pause();
                avatarVideo.removeAttribute('src');
                return;
            }

            currentObjectUrl = URL.createObjectURL(record.blob);
            const tf = sanitizeTransform(record.transform);
            const mediaType = typeof record.type === 'string' ? record.type : record.blob.type || '';

            avatarTrigger.classList.remove('is-empty');
            avatarDefault.style.display = 'none';

            if (mediaType.startsWith('video/')) {
                avatarImg.style.display = 'none';
                avatarImg.removeAttribute('src');
                avatarVideo.src = currentObjectUrl;
                avatarVideo.style.display = 'block';
                applyTransformStyle(avatarVideo, tf);
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) {
                    avatarVideo.play().catch(() => {});
                }
            } else {
                avatarVideo.style.display = 'none';
                avatarVideo.pause();
                avatarVideo.removeAttribute('src');
                avatarImg.src = currentObjectUrl;
                avatarImg.style.display = 'block';
                applyTransformStyle(avatarImg, tf);
            }
        }

        function closeMenu() {
            avatarMenu.classList.remove('open');
        }

        avatarTrigger.setAttribute('role', 'button');
        avatarTrigger.setAttribute('tabindex', '0');
        avatarTrigger.setAttribute('aria-label', '設定個人頭像');
        avatarTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!currentRecord) {
                avatarInput.click();
            } else {
                avatarMenu.classList.toggle('open');
            }
        });
        avatarTrigger.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            avatarTrigger.click();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                avatarVideo.pause();
            } else if (currentRecord && avatarVideo.style.display === 'block' &&
                !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                avatarVideo.play().catch(() => {});
            }
        });

        document.addEventListener('click', (e) => {
            if (!profileWidget.contains(e.target)) closeMenu();
        });

        document.getElementById('btnUploadNew').addEventListener('click', () => {
            closeMenu();
            avatarInput.click();
        });

        document.getElementById('btnOpenCrop').addEventListener('click', () => {
            closeMenu();
            if (currentRecord) {
                pendingFile = null;
                openCropModal(currentRecord.blob, currentRecord.type, currentRecord.transform);
            }
        });

        document.getElementById('btnResetDefault').addEventListener('click', async () => {
            closeMenu();
            if (!confirm(t('profile_reset_confirm'))) return;
            currentRecord = null;
            await deleteProfileMedia();
            renderMainAvatar(null);
        });

        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            avatarInput.value = '';
            if (!file) return;

            if (file.size > MAX_SIZE_MB * 1024 * 1024) {
                alert(i18n[currentLang].profile_size_err(MAX_SIZE_MB));
                return;
            }
            const isSupportedMedia = file.type.startsWith('image/') || file.type.startsWith('video/') ||
                /\.(?:png|jpe?g|gif|webp|mp4|webm|mov)$/i.test(file.name);
            if (!isSupportedMedia) {
                alert(t('alert_format_err'));
                return;
            }

            pendingFile = file;
            const inferredType = file.type || (/\.(?:mp4|webm|mov)$/i.test(file.name) ? 'video/mp4' : 'image/png');
            pendingFileType = inferredType;
            openCropModal(file, inferredType, { x: 0, y: 0, scale: 1 });
        });

        function openCropModal(blob, type, initialTransform) {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            previewUrl = URL.createObjectURL(blob);

            draftTransform = sanitizeTransform(initialTransform);
            zoomSlider.value = draftTransform.scale;

            if (typeof type === 'string' && type.startsWith('video/')) {
                cropImg.style.display = 'none';
                cropVideo.src = previewUrl;
                cropVideo.style.display = 'block';
                cropVideo.play().catch(() => {});
            } else {
                cropVideo.style.display = 'none';
                cropVideo.pause();
                cropImg.src = previewUrl;
                cropImg.style.display = 'block';
            }

            updatePreviewTransform();
            cropModal.classList.add('open');
        }

        function closeCropModal() {
            cropModal.classList.remove('open');
            cropVideo.pause();
            cropVideo.removeAttribute('src');
            cropImg.removeAttribute('src');
            pendingFile = null;
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
                previewUrl = null;
            }
        }

        function updatePreviewTransform() {
            const activeEl = cropVideo.style.display === 'block' ? cropVideo : cropImg;
            applyTransformStyle(activeEl, draftTransform);
        }

        let isDragging = false;
        let startX = 0, startY = 0, originX = 0, originY = 0;

        cropStage.addEventListener('pointerdown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            originX = draftTransform.x;
            originY = draftTransform.y;
            cropStage.setPointerCapture(e.pointerId);
        });

        cropStage.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const stageSize = cropStage.clientWidth || 200;
            const dxPercent = ((e.clientX - startX) / stageSize) * 100;
            const dyPercent = ((e.clientY - startY) / stageSize) * 100;

            const limit = 50 * draftTransform.scale;
            draftTransform.x = Math.max(-limit, Math.min(limit, originX + dxPercent));
            draftTransform.y = Math.max(-limit, Math.min(limit, originY + dyPercent));
            updatePreviewTransform();
        });

        const stopCropDrag = (e) => {
            isDragging = false;
            try { cropStage.releasePointerCapture(e.pointerId); } catch (err) {}
        };
        cropStage.addEventListener('pointerup', stopCropDrag);
        cropStage.addEventListener('pointercancel', stopCropDrag);

        zoomSlider.addEventListener('input', (e) => {
            draftTransform.scale = parseFloat(e.target.value);
            updatePreviewTransform();
        });

        document.getElementById('btnResetTransform').addEventListener('click', () => {
            draftTransform = { x: 0, y: 0, scale: 1 };
            zoomSlider.value = 1;
            updatePreviewTransform();
        });

        document.getElementById('btnCancelCrop').addEventListener('click', closeCropModal);

        document.getElementById('btnSaveCrop').addEventListener('click', async () => {
            const targetBlob = pendingFile || currentRecord?.blob;
            const targetType = pendingFile ? (pendingFile.type || pendingFileType) : currentRecord?.type;
            if (!targetBlob) return closeCropModal();

            currentRecord = {
                blob: targetBlob,
                type: targetType,
                transform: { ...draftTransform }
            };

            await saveProfileMedia(currentRecord);
            renderMainAvatar(currentRecord);
            closeCropModal();
        });

        let userNameSaveTimer = null;
        const flushUserName = () => {
            clearTimeout(userNameSaveTimer);
            userNameSaveTimer = null;
            safeLocalStorageSet('profile_user_name', userNameInput.value);
        };
        userNameInput.addEventListener('input', () => {
            clearTimeout(userNameSaveTimer);
            userNameSaveTimer = setTimeout(flushUserName, 250);
        });
        window.addEventListener('pagehide', flushUserName);

        window.addEventListener('DOMContentLoaded', async () => {
            const savedName = localStorage.getItem('profile_user_name');
            if (savedName) userNameInput.value = savedName;

            try {
                const savedMedia = await loadProfileMedia();
                if (savedMedia) {
                    currentRecord = savedMedia;
                    renderMainAvatar(currentRecord);
                }
            } catch (e) {
                console.error('Avatar load failed:', e);
            }
        });

        return { clearAll: deleteProfileMedia };
    })();

    /* =====================================================================
- 獨立模組：加班快速鍵音效 (內建收銀機音效 + 自訂 MP3 雙層持久化 + Web Audio 播放)
- ===================================================================== */
    const QuickSoundModule = (() => {
        const DB_NAME = 'SalaryApp_QuickSoundDB';
        const STORE_NAME = 'audio';
        const FALLBACK_KEY = 'salaryApp_QuickSound_Fallback';
        const MAX_SIZE_MB = 5;

        let audioCtx = null;
        let customDataUrl = '';
        let customAudioEl = null;
        let customBuffer = null;
        let customBufferPromise = null;
        let customName = '';

        function getAudioCtx() {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            if (!audioCtx) audioCtx = new AudioCtx();
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
            return audioCtx;
        }

        function openDB() {
            return new Promise((resolve, reject) => {
                if (!window.indexedDB) return reject(new Error('No IndexedDB'));
                const req = indexedDB.open(DB_NAME, 1);
                req.onupgradeneeded = (e) => e.target.result.createObjectStore(STORE_NAME);
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => reject(e.target.error);
            });
        }

        async function saveSound(record) {
            // 1. 優先存入 IndexedDB（純字串相容性最高）
            try {
                const db = await openDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readwrite');
                    tx.objectStore(STORE_NAME).put(record, 'quickAdd');
                    tx.oncomplete = () => { db.close(); resolve(); };
                    tx.onerror = () => { db.close(); reject(tx.error); };
                });
            } catch (e) {
                console.warn('IndexedDB save fallback:', e);
            }

            // 2. 同步備份至 localStorage（檔案小於 ~2MB 時，防止本機開啟 HTML 無法使用 IndexedDB）
            try {
                if (record.dataUrl && record.dataUrl.length < 2500000) {
                    safeLocalStorageSet(FALLBACK_KEY, JSON.stringify(record));
                } else {
                    localStorage.removeItem(FALLBACK_KEY);
                }
            } catch (e) {}
        }

        async function loadSound() {
            try {
                const db = await openDB();
                const res = await new Promise((resolve) => {
                    const tx = db.transaction(STORE_NAME, 'readonly');
                    const req = tx.objectStore(STORE_NAME).get('quickAdd');
                    req.onsuccess = () => { db.close(); resolve(req.result || null); };
                    req.onerror = () => { db.close(); resolve(null); };
                });
                if (res && res.dataUrl) return res;
            } catch (e) {}

            try {
                const fallback = localStorage.getItem(FALLBACK_KEY);
                if (fallback) {
                    const parsed = JSON.parse(fallback);
                    if (parsed && parsed.dataUrl) return parsed;
                }
            } catch (e) {}
            return null;
        }

        async function deleteSound() {
            localStorage.removeItem(FALLBACK_KEY);
            try {
                const db = await openDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readwrite');
                    tx.objectStore(STORE_NAME).delete('quickAdd');
                    tx.oncomplete = () => { db.close(); resolve(); };
                    tx.onerror = () => { db.close(); reject(tx.error); };
                });
            } catch (e) {}
        }

        function dataUrlToArrayBuffer(dataUrl) {
            const base64 = dataUrl.split(',')[1];
            const binary = atob(base64);
            const len = binary.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
            return bytes.buffer;
        }

        function refreshStatus() {
            const statusEl = document.getElementById('quickSoundStatus');
            const resetBtn = document.getElementById('btnResetQuickSound');
            if (statusEl) {
                statusEl.textContent = customName || t('quick_sound_default');
            }
            if (resetBtn) {
                resetBtn.classList.toggle('hidden', !customDataUrl);
            }
        }

        async function bindCustomAudio(record) {
            const dataUrl = typeof record?.dataUrl === 'string' ? record.dataUrl : '';
            if (!/^data:(?:audio\/|application\/octet-stream|;)/i.test(dataUrl)) {
                customDataUrl = '';
                customAudioEl = null;
                customBuffer = null;
                customBufferPromise = null;
                customName = '';
                refreshStatus();
                return;
            }

            customDataUrl = dataUrl;
            customName = sanitizeText(record.name, 100, '自訂音效');
            customBuffer = null;
            customBufferPromise = null;
            customAudioEl = new Audio(customDataUrl);
            customAudioEl.preload = 'auto';
            refreshStatus();
            // 不在頁面載入時建立 AudioContext；第一次播放時才解碼，
            // 避免瀏覽器自動播放政策警告，也減少初始載入工作。
        }

        function ensureCustomBuffer() {
            if (customBuffer || customBufferPromise || !customDataUrl) return customBufferPromise;
            const ctx = getAudioCtx();
            if (!ctx) return null;
            let audioData;
            try {
                audioData = dataUrlToArrayBuffer(customDataUrl);
            } catch (err) {
                return null;
            }
            customBufferPromise = ctx.decodeAudioData(audioData)
                .then((buffer) => { customBuffer = buffer; return buffer; })
                .catch(() => { customBuffer = null; return null; })
                .finally(() => { customBufferPromise = null; });
            return customBufferPromise;
        }

        // 內建合成：收銀機「喀鏘！」入帳音效
        function playDefaultChaChing() {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const now = ctx.currentTime;

            const noiseLen = Math.floor(ctx.sampleRate * 0.055);
            const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < noiseLen; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.35));
            }
            const noiseSrc = ctx.createBufferSource();
            noiseSrc.buffer = noiseBuf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1600, now);
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.35, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
            noiseSrc.connect(filter).connect(noiseGain).connect(ctx.destination);
            noiseSrc.start(now);

            const bellStart = now + 0.075;
            const partials = [
                { freq: 2093, gain: 0.22, dur: 0.85 },
                { freq: 2637, gain: 0.14, dur: 0.70 },
                { freq: 3136, gain: 0.12, dur: 0.65 },
                { freq: 4186, gain: 0.10, dur: 0.55 },
                { freq: 5420, gain: 0.06, dur: 0.40 }
            ];
            partials.forEach(p => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(p.freq, bellStart);
                g.gain.setValueAtTime(0.001, bellStart);
                g.gain.linearRampToValueAtTime(p.gain, bellStart + 0.008);
                g.gain.exponentialRampToValueAtTime(0.0008, bellStart + p.dur);
                osc.connect(g).connect(ctx.destination);
                osc.start(bellStart);
                osc.stop(bellStart + p.dur + 0.02);
            });
        }

        function play() {
            // 若已上傳自訂音檔，優先播放自訂音檔（不再誤退回內建音效）
            if (customDataUrl) {
                const ctx = getAudioCtx();
                if (ctx && customBuffer) {
                    try {
                        const src = ctx.createBufferSource();
                        src.buffer = customBuffer;
                        src.connect(ctx.destination);
                        src.start(0);
                        return;
                    } catch (e) {}
                }
                ensureCustomBuffer();
                if (customAudioEl) {
                    try {
                        customAudioEl.currentTime = 0;
                        customAudioEl.play().catch(() => {});
                        return;
                    } catch (e) {}
                }
                return;
            }
            playDefaultChaChing();
        }

        async function reset() {
            await deleteSound();
            await bindCustomAudio(null);
            playDefaultChaChing();
        }

        function readFileAsDataUrl(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsDataURL(file);
            });
        }

        window.addEventListener('DOMContentLoaded', async () => {
            const fileInput = document.getElementById('quickSoundInput');
            if (fileInput) {
                fileInput.addEventListener('change', async (e) => {
                    const file = e.target.files[0];
                    fileInput.value = '';
                    if (!file) return;
                    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
                        alert(t('quick_sound_size_err'));
                        return;
                    }
                    const isSupportedAudio = file.type.startsWith('audio/') ||
                        /\.(?:mp3|wav|m4a|ogg|aac)$/i.test(file.name);
                    if (!isSupportedAudio) {
                        alert(t('alert_format_err'));
                        return;
                    }
                    try {
                        const dataUrl = await readFileAsDataUrl(file);
                        const record = { dataUrl, name: file.name };
                        // 先綁定再存檔，確保當下立即可播放
                        await bindCustomAudio(record);
                        await saveSound(record);
                        play();
                    } catch (err) {
                        console.error('Sound upload failed:', err);
                        alert(t('alert_read_err'));
                    }
                });
            }

            try {
                const saved = await loadSound();
                if (saved) await bindCustomAudio(saved);
                else refreshStatus();
            } catch (e) {
                refreshStatus();
            }
        });

        return { play, reset, refreshStatus, clearAll: deleteSound };
    })();
