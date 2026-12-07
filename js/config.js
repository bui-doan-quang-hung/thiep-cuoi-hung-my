/* =========================================================
   CẤU HÌNH THIỆP — sửa thông tin ở đây, không cần đụng code khác
   ========================================================= */
window.WEDDING = {
  // Tự động cuộn sau khi mở thiệp (false để tắt) và tốc độ (px mỗi giây)
  autoScroll: true,
  autoScrollSpeed: 38,

  // Nhạc nền: chép file mp3 vào assets/music.mp3 (để trống "" thì ẩn nút nhạc)
  music: "assets/music.mp3",

  // Nơi nhận xác nhận tham dự (Google Apps Script / Formspree...).
  // Để trống "" thì xác nhận chỉ hiện lời cảm ơn trên máy khách.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbymH4QESKyvT_AG-5oCzq6xbDCCe00dP-8CU8vJPEosEm8Hy2zuNNlzIHmBB1Qg6kzB/exec",

  // Link mặc định (không có ?nha=...) hiển thị bên nào trước
  defaultSide: "trai",

  sides: {
    trai: {
      label: "Nhà Trai",
      ceremony: "LỄ THÀNH HÔN",
      inviteSub: "TỚI DỰ LỄ THÀNH HÔN CỦA CON CHÚNG TÔI",
      countdownTo: "2027-01-02T10:30:00+07:00",
      place: "TẠI TƯ GIA NHÀ TRAI",
      address: "Nhà nghỉ trọ cô Hồng, Bản Sấm, xã Cúc Phương, Ninh Bình",
      events: [
        {
          title: "BỮA TIỆC CHUNG VUI",
          weekday: "THỨ SÁU",
          date: "01.01.2027",
          lunar: "Tức ngày 24 tháng 11 năm Bính Ngọ",
          time: "" // điền giờ nếu muốn, ví dụ "17:00"
        },
        {
          title: "LỄ THÀNH HÔN",
          weekday: "THỨ BẢY",
          date: "02.01.2027",
          lunar: "Tức ngày 25 tháng 11 năm Bính Ngọ",
          time: "10:30"
        }
      ]
    },
    gai: {
      label: "Nhà Gái",
      ceremony: "LỄ VU QUY",
      inviteSub: "TỚI DỰ LỄ VU QUY CỦA CON GÁI CHÚNG TÔI",
      countdownTo: "2027-01-02T08:30:00+07:00",
      place: "TẠI TƯ GIA NHÀ GÁI",
      address: "Đồ gỗ Chuyên Định, phường Tam Chúc, Ninh Bình",
      events: [
        {
          title: "BỮA TIỆC CHUNG VUI",
          weekday: "THỨ SÁU",
          date: "01.01.2027",
          lunar: "Tức ngày 24 tháng 11 năm Bính Ngọ",
          time: ""
        },
        {
          title: "LỄ VU QUY",
          weekday: "THỨ BẢY",
          date: "02.01.2027",
          lunar: "Tức ngày 25 tháng 11 năm Bính Ngọ",
          time: "08:30"
        }
      ]
    }
  },

  // Ảnh trong "Album of love" (tên file trong assets/photos & assets/thumbs)
  album: [
    "duc_0001", "duc_9724", "duc_0096", "duc_0307", "duc_0266", "duc_0284",
    "duc_0070", "duc_0347", "duc_0168", "duc_0185", "duc_0221",
    "duc_0395", "duc_0487", "duc_0560", "duc_0584", "duc_0600", "duc_0604",
    "duc_0631", "duc_0650", "duc_0654", "duc_0669", "duc_0687", "duc_9196",
    "duc_9368", "duc_9401", "duc_9472", "duc_9526", "duc_9582", "duc_9650",
    "duc_9675", "duc_9684"
  ]
};
