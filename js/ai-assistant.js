/**
 * CƯỜNG CHÂN CHẤT — AI TÂM TÌNH (v1.1)
 * Trợ lý ảo đối thoại thông minh mô phỏng tư tưởng, văn phong chú Lăng Đình Cường
 * Hỗ trợ gợi ý viết bài, chú thích ảnh và hướng dẫn sử dụng các ô bổ sung dữ liệu.
 */

class CuongChanChatAI {
  constructor() {
    this.historyKey = 'ccc_chat_history_v1';
    this.speechEnabled = true;
    this.isResponding = false;

    this.knowledge = [
      {
        keywords: ['thêm thông tin', 'số điện thoại', 'địa chỉ', 'đăng bài', 'thêm ảnh', 'tải ảnh', 'hướng dẫn', 'bổ sung'],
        response: `Ở phiên bản v1.1 này, bạn có thể tự bổ sung mọi thông tin rất dễ dàng ngay trên trang:\n• Thêm bài viết & ảnh minh họa: ngay tại mục "Góc chia sẻ" (#goc-viet), điền tiêu đề, tên, SĐT, địa chỉ, chọn ảnh rồi bấm "Đăng bài".\n• Thêm nhiều hình ảnh kỷ niệm: kéo xuống mục "Thư viện hình ảnh" (#thu-vien-anh).\n• Cập nhật Số điện thoại, Địa chỉ, Email, Ảnh đại diện của riêng bạn: bấm nút "✏️ Bổ sung / Sửa" trong thẻ Hồ sơ ở mục "Kết nối" (#ket-noi), hoặc điền vào form gửi thông tin bên cạnh.`
      },
      {
        keywords: ['sao lưu', 'backup', 'xuất dữ liệu', 'nhập dữ liệu', 'json', 'mất dữ liệu'],
        response: `Toàn bộ bài viết, hình ảnh, số điện thoại và lời nhắn bạn thêm được lưu an toàn ngay trên trình duyệt thiết bị (IndexedDB & LocalStorage). Cuối mục "Kết nối", bạn có thể bấm "📥 Xuất bản sao lưu (.json)" để tải toàn bộ kỷ niệm về máy tính hoặc chuyển sang điện thoại khác bất cứ lúc nào.`
      },
      {
        keywords: ['chào', 'hello', 'hi', 'bác', 'chú', 'alo', 'chào chú', 'chào bạn'],
        response: `Chào bạn! Chú là Lăng Đình Cường đây. Rất vui được gặp bạn ở góc nhỏ Chân Chất phiên bản v1.1. Bạn có thể tâm sự cùng chú, hoặc tự tay đăng thêm bài viết, hình ảnh và thông tin liên hệ của mình lên trang nhé!`
      },
      {
        keywords: ['21km', 'chạy', 'marathon', 'đền hùng', 'chạy bộ', 'về nguồn', 'huy chương'],
        response: `Ngày 05/04/2026 là một ngày chú nhớ mãi: hoàn thành 21 km tại Đền Hùng Marathon – "Về Nguồn" ở tuổi 55. Tấm huy chương ấy không phải để khoe thành tích, mà là lời nhắc nhở rằng: cơ thể này, nếu ta biết trân trọng và kiên trì từng bước nhỏ mỗi ngày, ta hoàn toàn có thể vượt qua giới hạn của tuổi tác. Bạn cũng vậy, hãy bắt đầu từ 500m, 1km, đừng vội vã!`
      },
      {
        keywords: ['học ai', 'công nghệ', '55 tuổi', 'tuổi tác', 'trí tuệ nhân tạo', 'già', 'học cái mới'],
        response: `Nhiều người hỏi chú 55 tuổi rồi còn học AI, làm công nghệ làm gì cho mệt đầu. Chú chỉ cười và bảo: "Tuổi tác không đóng cánh cửa lại, nó chỉ nhắc ta chọn điều đáng làm hơn." Không biết thì học, chưa làm được thì làm từng chút một. Đừng bao giờ để nỗi sợ bị chê cười cản trở sự tò mò và ham học của mình, bạn nhé!`
      },
      {
        keywords: ['39kg', 'phẫu thuật', 'sức khỏe', 'ốm', 'bệnh', 'hồi phục', 'yếu'],
        response: `Trước một ca phẫu thuật lớn, chú từng sụt cân chỉ còn 39 kg, người gầy rộc và yếu ớt. Đi qua lằn ranh ấy, chú thấu hiểu một điều tận đáy lòng: sức khỏe không phải thứ ta có thể đem ra mặc cả với cuộc đời. Từ đó, chú tập thở sâu mỗi sáng, ăn uống thanh đạm điều độ, giữ tâm an và trân quý từng nhịp thở.`
      },
      {
        keywords: ['cha mẹ', 'gia đình', 'hiếu', 'bố mẹ', 'con cái', 'nhà'],
        response: `Có câu này chú luôn tự nhắc mình: "Tiền bạc mất đi còn kiếm lại được, nhưng thời gian bên cha mẹ thì không." Đừng để lời hỏi thăm thành chuyện ngày mai. Hôm nay, nếu rảnh dù chỉ 5 phút, hãy bấm máy gọi về hỏi mẹ ăn cơm chưa, bố khỏe không. Sự hiện diện và lòng hiếu thảo chính là phúc đức lớn nhất của đời người.`
      },
      {
        keywords: ['vợ chồng', 'hôn nhân', 'tình nghĩa', 'bạn đời', 'cãi nhau', 'ly hôn'],
        response: `Đi cùng nhau qua năm tháng, điều quý nhất ở nghĩa vợ chồng không phải lời hứa cao sang, mà là chữ "Thương". Thương những lúc chăm nhau ốm, nhường nhau một câu lúc giận hờn, chia sẻ cùng nhau bát canh nóng. Sống với nhau bằng cái tình, cái nghĩa thì sóng gió nào cũng nhẹ nhàng vượt qua.`
      },
      {
        keywords: ['biết đủ', 'tham', 'tiền', 'giàu', 'áp lực', 'stress', 'bình an'],
        response: `Cổ nhân dạy không sai: "Biết đủ là giàu tối thượng." Phấn đấu làm ăn lương thiện là đúng, nhưng đừng để lòng tham và sự so đo với thiên hạ cướp mất giấc ngủ ngon và sự bình an trong tâm hồn. Cơm ngày ba bữa, tối ngủ không lo nghĩ, người thân khỏe mạnh – đó đã là đại phú quý rồi bạn à.`
      },
      {
        keywords: ['tử tế', 'sống thật', 'lừa dối', 'giả tạo', 'đạo đức'],
        response: `Tôn chỉ cả đời của chú gói gọn trong 6 chữ: "Sống thật - Sống tử tế - Sống có ích." Ở đời, khôn lỏi có thể thắng trước mắt, nhưng chỉ có sự chân thành, giữ lời hứa và lòng tử tế mới giúp ta đi đường dài mà không hổ thẹn với lòng mình.`
      },
      {
        keywords: ['buồn', 'mệt', 'thất bại', 'chán', 'tuyệt vọng', 'bế tắc', 'cô đơn'],
        response: `Chú hiểu, ai trong đời cũng có những ngày giông bão, thấy mình cô độc và kiệt sức. Chú xin tặng bạn câu này: "Không có ánh sáng, ngay cả cái bóng cũng bỏ bạn mà đi." Những lúc tối tăm nhất, hãy thắp sáng ngọn lửa bên trong mình: giữ tự trọng, hít một hơi thật sâu, nghỉ ngơi một chút rồi kiên cường bước tiếp. Chú luôn tin ở bạn!`
      },
      {
        keywords: ['biết ơn', 'cảm ơn', 'sổ tay', 'lòng biết ơn'],
        response: `Lòng biết ơn là liều thuốc chữa lành tuyệt diệu nhất. Khi ta biết ơn từng hạt cơm, từng giọt nước, biết ơn người đã nâng đỡ mình lúc hoạn nạn, tâm ta sẽ tự khắc rộng mở và tràn đầy bình an. Bạn hãy thử viết 3 điều bạn biết ơn vào "Sổ tay biết ơn" trên trang nhé!`
      },
      {
        keywords: ['5 giá trị', 'giá trị sống', 'triết lý'],
        response: `Năm điều làm gốc cho đời sống bình an của chú là: 1. Biết đủ (không tham lam), 2. Biết ơn (trân trọng cuộc đời), 3. Thuận tự nhiên (không cưỡng ép), 4. Sống tử tế (chân thành nâng đỡ nhau), và 5. An nhiên (tĩnh tại trước biến cố).`
      }
    ];

    this.defaultResponses = [
      `Cảm ơn bạn đã trải lòng. Cuộc đời là một dòng chảy, mỗi trải nghiệm dù vui hay buồn đều để lại cho ta một bài học quý. Bạn hãy hít một hơi thật sâu, giữ tâm bình thản nhé!`,
      `Chú lắng nghe điều bạn vừa chia sẻ. Sống ở đời, đôi khi buông bớt một chút kỳ vọng, tập trung làm tốt việc trước mắt với lòng tử tế, tự nhiên mọi sự sẽ thông suốt.`,
      `Một góc nhìn rất thú vị! Chú tin rằng khi ta đối diện với cuộc sống bằng sự chân thật và lòng biết ơn, ta sẽ luôn tìm thấy con đường sáng để bước tiếp.`
    ];

    this.init();
  }

  init() {
    this.setupDOM();
    this.loadHistory();
    this.setupEvents();
  }

  setupDOM() {
    this.launcher = document.getElementById('aiLauncherBtn');
    this.chatWindow = document.getElementById('aiChatWindow');
    this.chatBody = document.getElementById('aiChatBody');
    this.input = document.getElementById('aiChatInput');
    this.sendBtn = document.getElementById('aiSendBtn');
    this.closeBtn = document.getElementById('aiCloseBtn');
    this.clearBtn = document.getElementById('aiClearBtn');
    this.speechBtn = document.getElementById('aiSpeechToggle');
  }

  setupEvents() {
    if (this.launcher) {
      this.launcher.addEventListener('click', () => this.toggleWindow());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.toggleWindow(false));
    }
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => this.clearHistory());
    }
    if (this.speechBtn) {
      this.speechBtn.addEventListener('click', () => {
        this.speechEnabled = !this.speechEnabled;
        this.speechBtn.textContent = this.speechEnabled ? '🔊' : '🔇';
        this.speechBtn.title = this.speechEnabled ? 'Đang bật đọc tiếng' : 'Đã tắt đọc tiếng';
      });
    }
    if (this.sendBtn) {
      this.sendBtn.addEventListener('click', () => this.handleSend());
    }
    if (this.input) {
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.handleSend();
        }
      });
    }

    document.querySelectorAll('.quick-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const text = e.currentTarget.getAttribute('data-prompt') || e.currentTarget.textContent;
        this.sendMessage(text);
      });
    });

    document.querySelectorAll('[data-open-ai]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleWindow(true);
        const prompt = btn.getAttribute('data-open-ai');
        if (prompt && prompt !== 'true') {
          setTimeout(() => this.sendMessage(prompt), 300);
        }
      });
    });
  }

  toggleWindow(open = null) {
    if (!this.chatWindow) return;
    const isOpen = open !== null ? open : !this.chatWindow.classList.contains('open');
    if (isOpen) {
      this.chatWindow.classList.add('open');
      this.input?.focus();
      this.scrollToBottom();
    } else {
      this.chatWindow.classList.remove('open');
    }
  }

  handleSend() {
    if (!this.input || this.isResponding) return;
    const text = this.input.value.trim();
    if (!text) return;
    this.input.value = '';
    this.sendMessage(text);
  }

  sendMessage(text) {
    this.appendMessage('user', text);
    this.saveMessage('user', text);

    this.isResponding = true;
    this.showTypingIndicator();

    setTimeout(() => {
      this.hideTypingIndicator();
      const reply = this.generateResponse(text);
      this.appendMessage('bot', reply);
      this.saveMessage('bot', reply);
      this.isResponding = false;
      this.scrollToBottom();

      if (this.speechEnabled) {
        this.speak(reply);
      }
    }, 550);
  }

  generateResponse(input) {
    const lower = input.toLowerCase().trim();

    if (lower.includes('thống kê') || lower.includes('bao nhiêu bài') || lower.includes('dữ liệu của tôi')) {
      const statsEl = document.getElementById('dataStatsSummary');
      if (statsEl && statsEl.textContent) {
        return `Hiện tại trên góc nhỏ của bạn đang có: ${statsEl.textContent}. Bạn có thể tiếp tục viết bài, tải thêm hình ảnh hoặc xuất file sao lưu bất kỳ lúc nào nhé!`;
      }
    }

    for (const item of this.knowledge) {
      const match = item.keywords.some(k => lower.includes(k));
      if (match) {
        return item.response;
      }
    }

    const randIndex = Math.floor(Math.random() * this.defaultResponses.length);
    return this.defaultResponses[randIndex];
  }

  /**
   * Gợi ý dàn ý và nội dung bài viết chân chất theo tiêu đề & chuyên mục
   */
  suggestArticleDraft(title, category) {
    const cleanTitle = (title || '').trim();
    const topicTitle = cleanTitle || 'Một ngày bình an và những điều đáng trân trọng';

    const templates = {
      health: {
        title: cleanTitle || 'Mười lăm phút vận động mỗi sáng để giữ thân khỏe tâm an',
        excerpt: 'Sức khỏe không đến từ những điều cao siêu, mà bắt đầu từ từng nhịp thở chậm, bữa cơm lành và bước chân kiên trì mỗi ngày.',
        content: `Hôm nay tôi muốn ghi lại vài suy nghĩ về chủ đề "${topicTitle}".\n\nĐi qua những lúc cơ thể mệt mỏi mới thấm thía rằng: còn khỏe để tự bước đi, tự thở nhẹ nhàng và tự làm việc mình thích đã là một món quà vô giá.\n\nMỗi buổi sáng, chỉ cần dành 15–20 phút đi bộ dưới nắng sớm, hít thở sâu và uống một ly nước ấm, ta sẽ thấy tinh thần nhẹ nhõm hơn hẳn. Đừng đợi đến khi đau ốm mới biết thương lấy cơ thể mình.\n\nMong rằng những dòng chia sẻ nhỏ này sẽ tiếp thêm cho bạn động lực rèn luyện mỗi ngày!`
      },
      family: {
        title: cleanTitle || 'Bữa cơm gia đình và những lời hỏi thăm giản dị',
        excerpt: 'Đi khắp muôn nơi, điều ấm áp nhất vẫn là tiếng cười nói bên mâm cơm nhà và sự quan tâm chân thành dành cho người thân.',
        content: `Nghĩ về "${topicTitle}", lòng tôi lại thấy ấm áp lạ thường.\n\nTrong guồng quay bận rộn của cuộc sống, nhiều khi ta mải miết với công việc mà quên mất một cuộc gọi về cho cha mẹ, một lời cảm ơn dành cho người bạn đời hay một cái ôm dành cho con cháu.\n\nGia đình không cần những điều xa hoa. Chỉ cần lúc sum họp biết lắng nghe nhau, lúc giận hờn biết nhường nhau một câu, thế là đủ giữ ngọn lửa ấm suốt nhiều năm tháng.`
      },
      learning: {
        title: cleanTitle || 'Không bao giờ là quá muộn để học một điều mới',
        excerpt: 'Chỉ cần giữ lòng tò mò và kiên nhẫn từng bước nhỏ, tuổi tác không thể ngăn cản ta khám phá công nghệ và tri thức mới.',
        content: `Khi bắt đầu tìm hiểu về "${topicTitle}", thú thật lúc đầu tôi cũng gặp không ít bỡ ngỡ.\n\nNhưng rồi tôi tự nhủ: mình học không phải để hơn thua với ai, mà để đầu óc luôn linh hoạt, để hiểu thêm thế giới hôm nay và kết nối gần hơn với con cháu.\n\nMỗi ngày học một chút, ghi chép lại cẩn thận, sai thì làm lại — dần dần những thứ từng tưởng như xa lạ lại trở thành người bạn đồng hành hữu ích.`
      },
      philosophy: {
        title: cleanTitle || 'Giữ tâm an nhiên giữa những ngày nhiều biến động',
        excerpt: 'Sống chậm lại một nhịp, biết đủ với những gì mình có và giữ trọn lòng tử tế là gốc rễ của sự bình yên.',
        content: `Có những lúc ngồi lặng yên nghĩ về "${topicTitle}", tôi nhận ra phần lớn âu lo của con người đến từ việc quá mong cầu những điều ngoài tầm tay.\n\nKhi ta biết ơn những điều bình dị đang có, làm tốt phần việc hôm nay với sự chân thật và không làm khó ai, tự khắc tâm trí sẽ nhẹ nhàng.\n\nChúc cho mỗi người đọc được những dòng này luôn giữ được ánh sáng ấm áp trong tim mình.`
      },
      community: {
        title: cleanTitle || 'Một kỷ niệm đẹp muốn lưu giữ cùng bạn bè',
        excerpt: 'Mỗi chặng đường đi qua đều để lại những dấu ấn khó quên — xin lưu lại đây làm kỷ niệm chân thành.',
        content: `Hôm nay tôi ghi lại câu chuyện "${topicTitle}" vào góc nhỏ này để sau này có dịp đọc lại và mỉm cười.\n\nCuộc sống đẹp lên từ những khoảnh khắc đời thường: một buổi gặp gỡ thân tình, một chuyến đi đáng nhớ, hay một lời động viên đúng lúc.\n\nCảm ơn những người đã đồng hành và mang lại niềm vui cho chặng đường này!`
      }
    };

    return templates[category] || templates.community;
  }

  /**
   * Gợi ý chú thích ấm áp cho hình ảnh
   */
  suggestPhotoCaption(title, address) {
    const cleanTitle = (title || '').trim() || 'khoảnh khắc bình dị';
    const placePart = address && address.trim() ? ` tại ${address.trim()}` : '';
    return `Lưu lại kỷ niệm "${cleanTitle}"${placePart}. Những khoảnh khắc chân thật và bình yên bên người thân, bạn bè luôn là tài sản quý giá nhất theo ta suốt chặng đường đời.`;
  }

  appendMessage(sender, text) {
    if (!this.chatBody) return;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.style.whiteSpace = 'pre-line';
    bubble.textContent = text;
    this.chatBody.appendChild(bubble);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    if (!this.chatBody) return;
    const ind = document.createElement('div');
    ind.className = 'chat-bubble bot typing-indicator';
    ind.id = 'aiTypingInd';
    ind.innerHTML = '<span>•</span> <span>•</span> <span>•</span>';
    this.chatBody.appendChild(ind);
    this.scrollToBottom();
  }

  hideTypingIndicator() {
    const ind = document.getElementById('aiTypingInd');
    if (ind) ind.remove();
  }

  scrollToBottom() {
    if (!this.chatBody) return;
    this.chatBody.scrollTop = this.chatBody.scrollHeight;
  }

  saveMessage(sender, text) {
    try {
      const history = JSON.parse(localStorage.getItem(this.historyKey) || '[]');
      history.push({ sender, text, timestamp: new Date().toISOString() });
      if (history.length > 50) history.shift();
      localStorage.setItem(this.historyKey, JSON.stringify(history));
    } catch (e) {
      console.warn('Lỗi lưu lịch sử chat:', e);
    }
  }

  loadHistory() {
    try {
      const history = JSON.parse(localStorage.getItem(this.historyKey) || '[]');
      if (history.length > 0) {
        history.forEach(item => this.appendMessage(item.sender, item.text));
      } else {
        this.appendMessage('bot', 'Chào bạn, chú là Lăng Đình Cường. Ở phiên bản v1.1 này, bạn có thể tự bổ sung thông tin (số điện thoại, địa chỉ), tải lên hình ảnh kỷ niệm và đăng bài viết mới ngay trên trang. Bạn cần chú hỗ trợ hay tâm sự điều gì hôm nay?');
      }
    } catch (e) {
      this.appendMessage('bot', 'Chào bạn, chú là Lăng Đình Cường. Rất vui được đón tiếp bạn ghé thăm!');
    }
  }

  clearHistory() {
    if (confirm('Bạn muốn xóa lịch sử cuộc trò chuyện này chứ?')) {
      localStorage.removeItem(this.historyKey);
      if (this.chatBody) {
        this.chatBody.innerHTML = '';
        this.appendMessage('bot', 'Đã làm mới cuộc trò chuyện. Chú luôn ở đây lắng nghe bạn!');
      }
    }
  }

  speak(text) {
    if (!('speechSynthesis' in window) || !this.speechEnabled) return;
    try {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*#_~•]/g, '');
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'vi-VN';
      utter.rate = 0.95;
      utter.pitch = 0.95;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn('Speech synthesis unsupported:', e);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.cuongChanChatAI = new CuongChanChatAI();
});
