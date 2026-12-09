/**
 * CƯỜNG CHÂN CHẤT — v1.1 Main Script
 * Sống thật · Sống tử tế · Sống có ích
 * Hỗ trợ bổ sung thông tin (SĐT, địa chỉ...), thư viện hình ảnh, đăng bài viết & sao lưu dữ liệu.
 */

// ==========================================
// 1. HẰNG SỐ & KHO BÀI VIẾT MẶC ĐỊNH
// ==========================================
const CATEGORY_TAGS = {
  health: '🌿 Sức khỏe · Thói quen',
  family: '👨‍👩‍👧 Gia đình · Tình nghĩa',
  learning: '🧠 Học hỏi · Công nghệ & AI',
  philosophy: '☀️ Triết lý sống',
  community: '📝 Kỷ niệm · Đóng góp'
};

const ARTICLES_DATA = [
  {
    id: 1,
    tag: 'Sức khỏe · Thói quen',
    category: 'health',
    author: 'Lăng Đình Cường',
    readTime: '4 phút đọc',
    title: 'Tài sản quý nhất nằm trong những nhịp thở đầu ngày',
    excerpt: 'Đôi khi, thay đổi không bắt đầu từ điều lớn lao. Nó bắt đầu từ lúc ta thức dậy, hít thở chậm và chịu vận động một chút.',
    fullContent: `
      <p>Sau những năm tháng đối diện với bệnh tật và từng có lúc thể trạng sụt giảm nghiêm trọng chỉ còn 39kg trước ca phẫu thuật, tôi ngộ ra một chân lý mộc mạc: <strong>sức khỏe không phải thứ để chúng ta đem ra thế chấp cho tham vọng hay bận rộn hằng ngày.</strong></p>
      <blockquote>“Khi có sức khỏe, người ta có ngàn ước mơ. Khi không còn sức khỏe, ước mơ duy nhất chỉ là được thở một cách nhẹ nhõm.”</blockquote>
      <p>Mỗi buổi sáng khi mở mắt, điều đầu tiên tôi làm không phải là với tay lấy chiếc điện thoại để xem tin tức hay mạng xã hội. Tôi nằm yên lặng 3 phút, đặt bàn tay lên ngực và cảm nhận từng nhịp đập, từng làn hơi thở đi vào đi ra qua cánh mũi. Tôi hít thật sâu vào bụng, giữ lại vài giây rồi thở ra thật chậm rãi.</p>
      <p>Sau đó, tôi uống một ly nước ấm, xỏ giày và bước ra đường. Không cần phải chạy ngay 10km hay 21km. Chỉ cần đi bộ nhanh 15–20 phút dưới ánh nắng sớm ban mai, để gió mát mơn man da thịt và mồ hôi rịn nhẹ trên trán. Nhịp thở sâu đầu ngày chính là liều thuốc bổ dưỡng nhất mà mẹ tự nhiên hào phóng ban tặng cho mỗi chúng ta.</p>
      <p>Nếu bạn đang cảm thấy mệt mỏi hay kiệt sức, ngày mai hãy thử thức dậy sớm hơn 20 phút, không vội vã, hít thở thật sâu và lắng nghe cơ thể mình lên tiếng.</p>
    `
  },
  {
    id: 2,
    tag: 'Gia đình · Lòng biết ơn',
    category: 'family',
    author: 'Lăng Đình Cường',
    readTime: '5 phút đọc',
    title: 'Còn cha mẹ, xin đừng để lời hỏi thăm thành chuyện ngày mai',
    excerpt: 'Tiền có thể kiếm lại. Thời gian bên cha mẹ thì không. Một cuộc gọi hôm nay đôi khi quý hơn món quà lớn.',
    fullContent: `
      <p>Tuổi đời càng nhiều, tôi càng thấm thía quy luật vô thường của tạo hóa. Chúng ta mải miết lao ra ngoài đời để kiếm tiền, tìm kiếm danh vọng và những mối quan hệ xã giao, để rồi đôi khi quên mất rằng ở quê nhà, mái tóc của cha mẹ đang bạc thêm từng ngày.</p>
      <blockquote>“Tiền bạc mất đi còn có cơ hội làm lại. Nhưng bước chân cha mẹ ngày một chậm, ánh mắt ngày một mờ, thời gian trôi qua là vĩnh viễn không quay về.”</blockquote>
      <p>Nhiều người trẻ hay tự nhủ: <em>"Để khi nào rảnh, cuối tuần hay có tiền rồi về thăm bố mẹ."</em> Nhưng có những chuyện trong đời, nếu ta cứ hẹn "ngày mai", thì cái ngày mai ấy có thể sẽ không bao giờ đến nữa.</p>
      <p>Cha mẹ già không cần những món quà đắt tiền hay những bữa tiệc xa hoa. Điều họ mong mỏi nhất chỉ là một tiếng chuông điện thoại reo lúc chập tối, nghe tiếng con hỏi: <em>"Bố mẹ hôm nay ăn cơm có ngon không? Trời trở gió mẹ có bị đau khớp không?"</em>. Chỉ một câu nói ấy thôi cũng đủ sưởi ấm cả một mùa đông già nua.</p>
      <p>Nếu cha mẹ bạn vẫn còn trên đời, ngay hôm nay, hãy gọi điện về nhà bạn nhé. Đừng chần chừ!</p>
    `
  },
  {
    id: 3,
    tag: 'Học hỏi · Công nghệ & AI',
    category: 'learning',
    author: 'Lăng Đình Cường',
    readTime: '6 phút đọc',
    title: 'Ở tuổi nào, ta cũng có quyền bắt đầu một điều mới',
    excerpt: 'Không biết thì học. Chưa làm được thì làm từng bước. Đừng để nỗi sợ bị chê cười quyết định phần đời còn lại.',
    fullContent: `
      <p>Khi tôi 55 tuổi, tôi bắt đầu ngồi vào bàn học cách dùng máy tính chuyên sâu, tìm hiểu về Trí tuệ nhân tạo (AI), học viết prompt, làm video và tự xây dựng góc chia sẻ này. Có người bạn trêu tôi: <em>"Già rồi, lo an dưỡng tuổi già đi, học mấy cái AI với công nghệ đó làm gì cho nhức đầu?"</em></p>
      <p>Tôi chỉ mỉm cười. Tôi học không phải để thi đua hay lấy bằng cấp, mà để giữ cho tâm hồn mình luôn tươi trẻ, để không bị bỏ lại phía sau và trên hết là để kết nối tốt hơn với con cháu và thế hệ trẻ.</p>
      <blockquote>“Bộ não của con người giống như một khu vườn. Nếu ta ngừng gieo hạt giống của sự tò mò và học hỏi, cỏ dại của sự trì trệ sẽ mọc đầy.”</blockquote>
      <p>Ban đầu cũng khó khăn lắm. Gõ bàn phím còn chậm, nhìn giao diện toàn tiếng Anh và thuật ngữ phức tạp đôi khi cũng toát mồ hôi. Nhưng tôi tự nhủ: mỗi ngày chỉ cần hiểu thêm một khái niệm, làm được một tính năng nhỏ, tích tiểu thành đại. Chậm cũng được, miễn là ta không dừng lại.</p>
      <p>Tuổi tác chỉ là một con số sinh học. Chừng nào trái tim bạn còn rung động trước cái mới, chừng đó bạn vẫn còn trẻ trung và đầy sức sống.</p>
    `
  },
  {
    id: 4,
    tag: 'Hôn nhân · Nghĩa tình',
    category: 'family',
    author: 'Lăng Đình Cường',
    readTime: '4 phút đọc',
    title: 'Sau nhiều năm chung sống, điều quý nhất là còn thương nhau',
    excerpt: 'Tình nghĩa không chỉ nằm trong lời nói lớn. Nó ở bữa cơm, lúc chăm nhau mệt và những lần biết nhường một câu.',
    fullContent: `
      <p>Tình yêu thuở đôi mươi thì nồng nàn, lãng mạn như hoa nở mùa xuân. Nhưng đi qua mấy mươi năm sóng gió, cùng nhau chia ngọt sẻ bùi, cùng lo toan cơm áo gạo tiền, thứ giữ hai con người ở lại bên nhau không còn là cảm xúc bồng bột nữa, mà là chữ <strong>"Nghĩa"</strong> và chữ <strong>"Thương"</strong>.</p>
      <blockquote>“Vợ chồng thương nhau, không phải là nhìn nhau đắm đuối suốt ngày, mà là cùng nhìn về một hướng và biết cúi xuống nhặt giúp nhau những gánh nặng.”</blockquote>
      <p>Những lúc vợ ốm, tự tay nấu một bát cháo hoa rắc chút hành hoa tiêu sọ mang vào giường. Những lúc chồng bực bội chuyện công việc ngoài xã hội, vợ biết nín nhịn bớt một lời để nhà cửa không dậy sóng. Đó chính là chân tình sâu sắc nhất.</p>
      <p>Thắng thua trong một cuộc tranh cãi với người bạn đời không bao giờ mang lại hạnh phúc. Thắng một câu nói mà mất đi một nụ cười, tổn thương một tấm lòng, thì người thắng cuộc thực chất là kẻ thua cuộc đau đớn nhất.</p>
    `
  },
  {
    id: 5,
    tag: 'Triết lý sống · Nội tâm',
    category: 'philosophy',
    author: 'Lăng Đình Cường',
    readTime: '5 phút đọc',
    title: 'Không có ánh sáng, ngay cả cái bóng cũng bỏ bạn mà đi',
    excerpt: 'Một câu ngắn để nhắc mình giữ lấy ánh sáng bên trong: lòng tử tế, sự tự trọng và khả năng đứng dậy sau khó khăn.',
    fullContent: `
      <p>Câu nói này đã đi theo tôi qua những thời điểm đen tối nhất của số phận. Khi ta ở trên đỉnh cao danh vọng hay dư dả tiền tài, xung quanh ta có biết bao nhiêu người vây quanh, tung hô và xu nịnh. Nhưng khi hoạn nạn ập đến, khi ta rơi xuống vực sâu của thất bại hoặc bệnh tật, số người còn ở lại chỉ đếm trên đầu ngón tay.</p>
      <blockquote>“Ngay cả cái bóng thân thiết nhất gắn liền với thân thể bạn, khi bước vào bóng tối, nó cũng rời bỏ bạn mà đi. Cho nên, bạn phải tự trở thành ánh sáng của chính cuộc đời mình.”</blockquote>
      <p>Ánh sáng ấy là gì? Đó là <strong>sự tự trọng</strong>, là <strong>lòng lương thiện kiên định</strong> và là <strong>ý chí bất khuất</strong> không cho phép mình gục ngã. Người khác có thể phụ bạc bạn, hoàn cảnh có thể nghiệt ngã với bạn, nhưng bạn tuyệt đối không được phép tự bỏ rơi bản thân mình.</p>
      <p>Hãy giữ cho ngọn nến trong tim luôn cháy sáng bằng lòng biết ơn và sự lạc quan. Rồi bóng tối nào cũng sẽ phải nhường chỗ cho bình minh.</p>
    `
  },
  {
    id: 6,
    tag: 'Về nguồn · Marathon',
    category: 'health',
    author: 'Lăng Đình Cường',
    readTime: '6 phút đọc',
    title: 'Càng đi xa, càng cần biết đường trở về',
    excerpt: 'Trở về với gia đình, với những điều giản dị, với cơ thể mình và với câu hỏi: điều gì thật sự đáng để mình dành thời gian?',
    fullContent: `
      <p>Ngày 5 tháng 4 năm 2026, tôi đứng trước cổng Đền Hùng linh thiêng, hòa mình vào hàng nghìn vận động viên trong giải chạy mang tên <strong>“Về Nguồn”</strong>. Ở tuổi 55, trước mắt tôi là cung đường dốc dài 21 km – cự ly Half Marathon mà trước đây tôi chưa từng dám nghĩ mình có thể chạm tới.</p>
      <p>Từ km số 14, đôi chân bắt đầu nặng trĩu như đeo chì, hơi thở dồn dập và cơ bắp bắt đầu run rẩy. Có những khoảnh khắc não bộ gào thét: <em>"Hay là dừng lại đi, mình 55 tuổi rồi, có cần chứng minh điều gì đâu?"</em>.</p>
      <blockquote>“Nhưng tôi tự nhủ với từng nhịp chân: Mình không chạy để hơn ai cả. Mình chạy để trở về với chính mình, về với nguồn cội của sự kiên cường mà cha ông đã truyền lại.”</blockquote>
      <p>Và khi tôi bước chân qua vạch đích ở Đền Hùng, nhận tấm huy chương lấp lánh ánh đồng trên ngực, nước mắt tôi đã rơi. Không phải vì huy chương, mà vì một sự biết ơn vô hạn đối với cơ thể này, với tổ tiên và với những tháng ngày gian khó đã rèn giũa nên một Lăng Đình Cường chân chất hôm nay.</p>
      <p>Càng đi xa trong đường đời, hãy luôn nhớ con đường trở về: về với sức khỏe, về với gia đình và về với sự bình an nơi sâu thẳm tâm hồn.</p>
    `
  }
];

function createIllustrationSvg(title, subtitle, bg1, bg2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <circle cx="620" cy="130" r="85" fill="#dfcf9e" opacity="0.88"/>
    <path d="M0 360 Q180 250 380 340 T800 280 L800 520 L0 520 Z" fill="#3f6046" opacity="0.85"/>
    <path d="M0 410 Q250 320 520 390 T800 360 L800 520 L0 520 Z" fill="#173d32" opacity="0.95"/>
    <text x="54" y="130" fill="#f5edd8" font-family="Georgia, serif" font-size="34" font-weight="700">${title}</text>
    <text x="54" y="176" fill="#dcd0a9" font-family="sans-serif" font-size="20">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_PHOTOS = [
  {
    id: 'default-photo-1',
    isDefault: true,
    title: 'Dấu mốc 21 km Đền Hùng · Về Nguồn (05/04/2026)',
    author: 'Lăng Đình Cường',
    address: 'Khu di tích lịch sử Đền Hùng, Phú Thọ',
    phone: '',
    date: '05/04/2026',
    caption: 'Khoảnh khắc vượt qua giới hạn tuổi 55 trên cung đường Về Nguồn. Hãy tự tải thêm những bức ảnh kỷ niệm của bạn vào thư viện này!',
    image: createIllustrationSvg('21 KM · VỀ NGUỒN', 'Đền Hùng Marathon · Tuổi 55 Kiên Cường', '#173d32', '#285746')
  },
  {
    id: 'default-photo-2',
    isDefault: true,
    title: 'Bình minh tuổi 55 · Học AI & Lan tỏa điều tử tế',
    author: 'Lăng Đình Cường',
    address: 'Góc nhỏ Chân Chất',
    phone: '',
    date: '14/11/2026',
    caption: 'Mỗi ngày thêm một bài viết, một tấm ảnh bình dị để lưu giữ ký ức đẹp cho bản thân và gia đình.',
    image: createIllustrationSvg('CƯỜNG CHÂN CHẤT', 'Sống thật · Sống tử tế · Sống có ích', '#285746', '#4a6b53')
  }
];

const DEFAULT_PROFILE = {
  name: 'Lăng Đình Cường',
  phone: '',
  email: '',
  address: '',
  zalo: '',
  job: 'Chạy bộ 21km · Học AI & Sáng tạo nội dung ở tuổi 55',
  bio: 'Sống thật, sống tử tế, sống có ích. Rất vui được kết nối và lắng nghe câu chuyện của bạn.',
  avatar: ''
};

// ==========================================
// 2. TIỆN ÍCH BẢO MẬT, ẢNH & LƯU TRỮ (INDEXEDDB + LOCALSTORAGE)
// ==========================================
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeImageUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (raw.startsWith('data:image/') || raw.startsWith('https://') || raw.startsWith('http://')) {
    return raw;
  }
  return '';
}

function formatTextToHtmlParagraphs(text) {
  const lines = String(text || '')
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return '<p></p>';
  return lines.map(line => `<p>${escapeHtml(line)}</p>`).join('');
}

function formatNowDate() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} · ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
}

function compressImageFile(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Tệp được chọn không phải là hình ảnh hợp lệ.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Không thể xử lý định dạng ảnh này.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mime, quality));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

const CCCStorage = {
  dbName: 'CuongChanChatDB_v1_1',
  storeName: 'kv',
  db: null,

  async init() {
    if (!('indexedDB' in window)) return null;
    if (this.db) return this.db;
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName);
          }
        };
        req.onsuccess = () => {
          this.db = req.result;
          resolve(this.db);
        };
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  },

  async get(key, fallback) {
    try {
      const db = await this.init();
      if (db) {
        const val = await new Promise((resolve) => {
          const tx = db.transaction(this.storeName, 'readonly');
          const req = tx.objectStore(this.storeName).get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(undefined);
        });
        if (val !== undefined) return val;
      }
    } catch (e) {}
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },

  async set(key, value) {
    try {
      const db = await this.init();
      if (db) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(this.storeName, 'readwrite');
          tx.objectStore(this.storeName).put(value, key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
    } catch (e) {}
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Nếu dữ liệu có ảnh lớn vượt quota localStorage (~5MB), IndexedDB vẫn đã lưu thành công
    }
  }
};

// Trạng thái dùng chung giữa các module để cập nhật thống kê & xuất sao lưu
const APP_STATE = {
  userPosts: [],
  galleryPhotos: [],
  profile: { ...DEFAULT_PROFILE },
  savedContacts: [],
  refreshDataStats: () => {}
};

// ==========================================
// 3. TỔNG HỢP ÂM THANH THIÊN NHIÊN (AMBIENT AUDIO)
// ==========================================
class AmbientAudioEngine {
  constructor() {
    this.isPlaying = false;
    this.ctx = null;
    this.noiseNode = null;
    this.gainNode = null;
    this.chimeTimer = null;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  play() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AudioContext();
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      this.noiseNode = this.ctx.createBufferSource();
      this.noiseNode.buffer = noiseBuffer;
      this.noiseNode.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 400;

      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.01, this.ctx.currentTime);
      this.gainNode.gain.exponentialRampToValueAtTime(0.2, this.ctx.currentTime + 2);

      this.noiseNode.connect(filter);
      filter.connect(this.gainNode);
      this.gainNode.connect(this.ctx.destination);

      this.noiseNode.start();
      this.isPlaying = true;

      this.playChime();
      this.chimeTimer = setInterval(() => {
        if (this.isPlaying) this.playChime();
      }, 9000);
    } catch (e) {
      this.isPlaying = false;
    }
  }

  playChime() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    try {
      const osc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, this.ctx.currentTime);
      chimeGain.gain.setValueAtTime(0, this.ctx.currentTime);
      chimeGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.1);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 4.5);
      osc.connect(chimeGain);
      chimeGain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 4.6);
    } catch (err) {}
  }

  stop() {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
      setTimeout(() => {
        try {
          this.noiseNode?.stop();
          this.noiseNode?.disconnect();
        } catch (e) {}
      }, 850);
    }
    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    this.isPlaying = false;
  }
}

// ==========================================
// 4. KHỞI TẠO ỨNG DỤNG CHÍNH
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  initReadingProgress();
  initThemeAndFont();
  initMobileMenu();
  initBackToTop();
  initAmbientAudio();
  updateCurrentYear();

  await CCCStorage.init();
  await initArticlesSystem();
  await initPhotoGallery();
  initGratitudeJournal();
  await initProfileAndContacts();
  initDataSync();
});

function initReadingProgress() {
  const bar = document.getElementById('readingProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

function updateCurrentYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

function initThemeAndFont() {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggleBtn');
  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');

  const themes = ['light', 'sepia', 'dark'];
  const themeLabels = { light: '🌿 Mộc', sepia: '📖 Sách', dark: '🌙 Đêm' };

  let currentTheme = localStorage.getItem('ccc_theme') || 'light';
  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
      applyTheme(currentTheme);
      localStorage.setItem('ccc_theme', currentTheme);
    });
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    if (themeBtn) themeBtn.textContent = themeLabels[theme] || '🎨';
  }

  let currentFontSize = parseInt(localStorage.getItem('ccc_font_size') || '16', 10);
  applyFontSize(currentFontSize);

  if (fontDecBtn) {
    fontDecBtn.addEventListener('click', () => {
      if (currentFontSize > 14) {
        currentFontSize -= 1;
        applyFontSize(currentFontSize);
      }
    });
  }

  if (fontIncBtn) {
    fontIncBtn.addEventListener('click', () => {
      if (currentFontSize < 21) {
        currentFontSize += 1;
        applyFontSize(currentFontSize);
      }
    });
  }

  function applyFontSize(size) {
    root.style.setProperty('--base-font-size', `${size}px`);
    localStorage.setItem('ccc_font_size', size);
  }
}

function initMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

function initBackToTop() {
  const topBtn = document.getElementById('topBtn');
  if (!topBtn) return;
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 350);
  }, { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initAmbientAudio() {
  const btn = document.getElementById('ambientToggleBtn');
  if (!btn) return;
  const engine = new AmbientAudioEngine();
  btn.addEventListener('click', () => {
    const isPlaying = engine.toggle();
    btn.classList.toggle('active', isPlaying);
    btn.title = isPlaying
      ? 'Đang phát tiếng gió thiền thiên nhiên (Bấm để tắt)'
      : 'Bật âm thanh thiên nhiên thư thái';
  });
}

// ==========================================
// 5. HỆ THỐNG BÀI VIẾT & ĐĂNG BÀI VIẾT MỚI (v1.1)
// ==========================================
async function initArticlesSystem() {
  const STORAGE_KEY = 'ccc_user_posts_v1';
  const grid = document.getElementById('postsGrid');
  const searchInput = document.getElementById('postSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('articleModal');
  const modalClose = document.getElementById('modalClose');
  const modalBody = document.getElementById('modalBody');
  const modalSpeakBtn = document.getElementById('modalSpeakBtn');
  const modalAskAIBtn = document.getElementById('modalAskAIBtn');

  // Composer elements
  const toggleBtn = document.getElementById('togglePostComposerBtn');
  const form = document.getElementById('userPostForm');
  const composerTitle = document.getElementById('postComposerTitle');
  const editingIdEl = document.getElementById('editingPostId');
  const titleEl = document.getElementById('postTitle');
  const categoryEl = document.getElementById('postCategory');
  const authorEl = document.getElementById('postAuthor');
  const phoneEl = document.getElementById('postPhone');
  const addressEl = document.getElementById('postAddress');
  const excerptEl = document.getElementById('postExcerpt');
  const imgFileEl = document.getElementById('postImageFile');
  const imgUrlEl = document.getElementById('postImageUrl');
  const imgPreviewWrap = document.getElementById('postImagePreviewWrap');
  const imgPreview = document.getElementById('postImagePreview');
  const removeImgBtn = document.getElementById('removePostImageBtn');
  const contentEl = document.getElementById('postContent');
  const aiSuggestBtn = document.getElementById('aiSuggestPostBtn');
  const cancelEditBtn = document.getElementById('cancelEditPostBtn');
  const submitPostBtn = document.getElementById('submitPostBtn');
  const statusEl = document.getElementById('postFormStatus');

  let activeCategory = 'all';
  let searchQuery = '';
  let activeArticle = null;
  let pendingImageData = '';

  APP_STATE.userPosts = await CCCStorage.get(STORAGE_KEY, []);
  const likesData = JSON.parse(localStorage.getItem('ccc_post_likes') || '{}');

  function getAllArticles() {
    return [...APP_STATE.userPosts, ...ARTICLES_DATA];
  }

  function updateImagePreview(src) {
    const safeSrc = sanitizeImageUrl(src);
    pendingImageData = safeSrc;
    if (safeSrc && imgPreview && imgPreviewWrap) {
      imgPreview.src = safeSrc;
      imgPreviewWrap.hidden = false;
    } else if (imgPreviewWrap) {
      imgPreviewWrap.hidden = true;
      if (imgPreview) imgPreview.src = '';
    }
  }

  if (toggleBtn && form) {
    toggleBtn.addEventListener('click', () => {
      const collapsed = form.classList.toggle('collapsed');
      toggleBtn.textContent = collapsed ? 'Mở khung viết bài ▼' : 'Thu gọn khung viết ▲';
      toggleBtn.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  if (imgFileEl) {
    imgFileEl.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file);
        updateImagePreview(dataUrl);
        if (imgUrlEl) imgUrlEl.value = '';
      } catch (err) {
        alert(err.message);
      }
    });
  }

  if (imgUrlEl) {
    imgUrlEl.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (val) updateImagePreview(val);
      else if (!imgFileEl?.files?.length) updateImagePreview('');
    });
  }

  if (removeImgBtn) {
    removeImgBtn.addEventListener('click', () => {
      if (imgFileEl) imgFileEl.value = '';
      if (imgUrlEl) imgUrlEl.value = '';
      updateImagePreview('');
    });
  }

  if (aiSuggestBtn) {
    aiSuggestBtn.addEventListener('click', () => {
      if (!window.cuongChanChatAI) return;
      const draft = window.cuongChanChatAI.suggestArticleDraft(titleEl?.value, categoryEl?.value);
      if (titleEl && !titleEl.value.trim()) titleEl.value = draft.title;
      if (excerptEl && !excerptEl.value.trim()) excerptEl.value = draft.excerpt;
      if (contentEl) {
        contentEl.value = contentEl.value.trim()
          ? `${contentEl.value.trim()}\n\n${draft.content}`
          : draft.content;
      }
      if (statusEl) {
        statusEl.style.color = 'var(--forest)';
        statusEl.textContent = '✨ AI Chú Cường đã gợi ý nội dung! Bạn có thể chỉnh sửa lại theo ý mình rồi bấm Đăng bài.';
      }
    });
  }

  function resetPostForm() {
    if (!form) return;
    form.reset();
    if (editingIdEl) editingIdEl.value = '';
    updateImagePreview('');
    if (composerTitle) composerTitle.textContent = '✍️ Chia sẻ câu chuyện hoặc bài viết của bạn';
    if (submitPostBtn) submitPostBtn.textContent = '📝 Đăng bài lên Góc chia sẻ';
    if (cancelEditBtn) cancelEditBtn.hidden = true;
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      resetPostForm();
      if (statusEl) statusEl.textContent = 'Đã hủy chỉnh sửa bài viết.';
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = titleEl.value.trim();
      const author = authorEl.value.trim() || 'Bạn đọc Chân Chất';
      const rawContent = contentEl.value.trim();
      if (!title || !rawContent) return;

      const category = categoryEl.value || 'community';
      const phone = phoneEl.value.trim();
      const address = addressEl.value.trim();
      const excerptInput = excerptEl.value.trim();
      const autoExcerpt = rawContent.replace(/\s+/g, ' ').slice(0, 150) + (rawContent.length > 150 ? '...' : '');
      const wordCount = rawContent.split(/\s+/).filter(Boolean).length;
      const readMinutes = Math.max(1, Math.round(wordCount / 180));
      const editId = editingIdEl.value ? Number(editingIdEl.value) : null;

      const postObj = {
        id: editId || Date.now(),
        isUserPost: true,
        category,
        tag: CATEGORY_TAGS[category] || '📝 Kỷ niệm · Đóng góp',
        author,
        phone,
        address,
        image: pendingImageData || sanitizeImageUrl(imgUrlEl?.value),
        readTime: `${readMinutes} phút đọc`,
        title,
        excerpt: excerptInput || autoExcerpt,
        rawContent,
        fullContent: formatTextToHtmlParagraphs(rawContent),
        createdAt: formatNowDate()
      };

      if (editId) {
        const idx = APP_STATE.userPosts.findIndex(p => p.id === editId);
        if (idx !== -1) APP_STATE.userPosts[idx] = postObj;
      } else {
        APP_STATE.userPosts.unshift(postObj);
      }

      await CCCStorage.set(STORAGE_KEY, APP_STATE.userPosts);
      resetPostForm();
      renderPosts();
      APP_STATE.refreshDataStats();

      if (statusEl) {
        statusEl.style.color = 'var(--forest)';
        statusEl.textContent = editId
          ? `✅ Đã cập nhật bài viết "${title}" thành công!`
          : `✅ Đã đăng bài viết "${title}" lên Góc chia sẻ!`;
      }
    });
  }

  function renderPosts() {
    if (!grid) return;
    grid.innerHTML = '';

    const allArticles = getAllArticles();
    const filtered = allArticles.filter(post => {
      const matchCat =
        activeCategory === 'all' ||
        post.category === activeCategory ||
        (activeCategory === 'community' && post.isUserPost);
      const q = searchQuery;
      const matchSearch =
        q === '' ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tag.toLowerCase().includes(q) ||
        (post.author || '').toLowerCase().includes(q) ||
        (post.address || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: var(--muted);">
          <p style="font-size: 19px;">🌿 Chưa có bài viết nào phù hợp với bộ lọc hiện tại.</p>
          <button type="button" class="btn btn-outline-dark" style="margin-top: 14px;" id="resetArticleFilterBtn">Xem tất cả bài viết</button>
        </div>
      `;
      document.getElementById('resetArticleFilterBtn')?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        activeCategory = 'all';
        filterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-category') === 'all'));
        renderPosts();
      });
      return;
    }

    filtered.forEach(post => {
      const postCard = document.createElement('article');
      postCard.className = 'post';
      const likeCount = likesData[post.id] || 0;
      const safeImage = sanitizeImageUrl(post.image);

      const coverHtml = safeImage
        ? `<div class="post-cover-wrap"><img src="${escapeHtml(safeImage)}" alt="${escapeHtml(post.title)}"></div>`
        : '';

      const metaItems = [];
      if (post.author) metaItems.push(`<span>✍️ ${escapeHtml(post.author)}</span>`);
      if (post.address) metaItems.push(`<span>📍 ${escapeHtml(post.address)}</span>`);
      if (post.phone) metaItems.push(`<span>📞 ${escapeHtml(post.phone)}</span>`);

      const userControls = post.isUserPost
        ? `<button type="button" class="icon-action-btn" data-edit-post="${post.id}" title="Sửa bài viết">✏️</button>
           <button type="button" class="icon-action-btn delete" data-delete-post="${post.id}" title="Xóa bài viết">🗑️</button>`
        : '';

      postCard.innerHTML = `
        ${coverHtml}
        <div class="tag-meta">
          <span class="tag">${escapeHtml(post.tag)}</span>
          <span class="read-time">${escapeHtml(post.readTime)}</span>
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <div class="post-author-meta">${metaItems.join('')}</div>
        <p>${escapeHtml(post.excerpt)}</p>
        <div class="post-footer">
          <button type="button" class="read-btn" data-read-id="${post.id}">
            Đọc toàn văn <span>↗</span>
          </button>
          <div class="post-actions-row">
            ${userControls}
            <button type="button" class="like-btn ${likeCount > 0 ? 'liked' : ''}" data-like-id="${post.id}" title="Yêu thích bài viết">
              ❤️ <span>${likeCount}</span>
            </button>
          </div>
        </div>
      `;
      grid.appendChild(postCard);
    });

    grid.querySelectorAll('[data-read-id]').forEach(btn => {
      btn.addEventListener('click', () => openArticle(Number(btn.getAttribute('data-read-id'))));
    });

    grid.querySelectorAll('[data-like-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.getAttribute('data-like-id'));
        likesData[id] = (likesData[id] || 0) + 1;
        localStorage.setItem('ccc_post_likes', JSON.stringify(likesData));
        btn.querySelector('span').textContent = likesData[id];
        btn.classList.add('liked');
      });
    });

    grid.querySelectorAll('[data-edit-post]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-edit-post'));
        const post = APP_STATE.userPosts.find(p => p.id === id);
        if (!post || !form) return;
        form.classList.remove('collapsed');
        if (toggleBtn) toggleBtn.textContent = 'Thu gọn khung viết ▲';
        editingIdEl.value = String(post.id);
        titleEl.value = post.title;
        categoryEl.value = post.category || 'community';
        authorEl.value = post.author || '';
        phoneEl.value = post.phone || '';
        addressEl.value = post.address || '';
        excerptEl.value = post.excerpt || '';
        contentEl.value = post.rawContent || '';
        updateImagePreview(post.image || '');
        if (composerTitle) composerTitle.textContent = '✏️ Chỉnh sửa bài viết đã đăng';
        if (submitPostBtn) submitPostBtn.textContent = '💾 Lưu cập nhật bài viết';
        if (cancelEditBtn) cancelEditBtn.hidden = false;
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    grid.querySelectorAll('[data-delete-post]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.getAttribute('data-delete-post'));
        if (!confirm('Bạn có chắc muốn xóa bài viết này khỏi Góc chia sẻ không?')) return;
        APP_STATE.userPosts = APP_STATE.userPosts.filter(p => p.id !== id);
        await CCCStorage.set(STORAGE_KEY, APP_STATE.userPosts);
        renderPosts();
        APP_STATE.refreshDataStats();
      });
    });
  }

  function openArticle(id) {
    const post = getAllArticles().find(p => p.id === id);
    if (!post || !modal || !modalBody) return;
    activeArticle = post;

    const safeImage = sanitizeImageUrl(post.image);
    const imgHtml = safeImage
      ? `<img class="modal-article-img" src="${escapeHtml(safeImage)}" alt="${escapeHtml(post.title)}">`
      : '';

    const extraMeta = [];
    if (post.author) extraMeta.push(`<span>Tác giả: ${escapeHtml(post.author)}</span>`);
    if (post.address) extraMeta.push(`<span>📍 ${escapeHtml(post.address)}</span>`);
    if (post.phone) extraMeta.push(`<span>📞 ${escapeHtml(post.phone)}</span>`);

    modalBody.innerHTML = `
      <div class="meta-bar" style="flex-wrap: wrap;">
        <span>${escapeHtml(post.tag)}</span>
        <span>•</span>
        <span>${escapeHtml(post.readTime)}</span>
        ${extraMeta.length ? '<span>•</span>' + extraMeta.join(' <span>•</span> ') : ''}
      </div>
      <h2>${escapeHtml(post.title)}</h2>
      ${imgHtml}
      ${post.fullContent}
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (modalSpeakBtn) {
    modalSpeakBtn.addEventListener('click', () => {
      if (!activeArticle) return;
      if (!('speechSynthesis' in window)) {
        alert('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói tự động.');
        return;
      }
      window.speechSynthesis.cancel();
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = activeArticle.fullContent;
      const utter = new SpeechSynthesisUtterance(`${activeArticle.title}. ${tempDiv.textContent}`);
      utter.lang = 'vi-VN';
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    });
  }

  if (modalAskAIBtn) {
    modalAskAIBtn.addEventListener('click', () => {
      if (!activeArticle) return;
      closeModal();
      if (window.cuongChanChatAI) {
        window.cuongChanChatAI.toggleWindow(true);
        setTimeout(() => {
          window.cuongChanChatAI.sendMessage(`Chú Cường ơi, cháu vừa đọc bài viết "${activeArticle.title}", chú có thể chia sẻ thêm cho cháu một lời khuyên sâu sắc hơn về chủ đề này không?`);
        }, 350);
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category') || 'all';
      renderPosts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderPosts();
    });
  }

  APP_STATE.renderPosts = renderPosts;
  renderPosts();
}

// ==========================================
// 6. THƯ VIỆN HÌNH ẢNH & KHOẢNH KHẮC (v1.1)
// ==========================================
async function initPhotoGallery() {
  const STORAGE_KEY = 'ccc_gallery_photos_v1';
  const form = document.getElementById('photoUploadForm');
  const fileInput = document.getElementById('photoFileInput');
  const urlInput = document.getElementById('photoUrlInput');
  const previewWrap = document.getElementById('photoPreviewWrap');
  const titleEl = document.getElementById('photoTitle');
  const authorEl = document.getElementById('photoAuthor');
  const phoneEl = document.getElementById('photoPhone');
  const addressEl = document.getElementById('photoAddress');
  const captionEl = document.getElementById('photoCaption');
  const aiSuggestBtn = document.getElementById('aiSuggestPhotoBtn');
  const statusEl = document.getElementById('photoFormStatus');
  const grid = document.getElementById('photoGalleryGrid');

  const photoModal = document.getElementById('photoModal');
  const photoModalClose = document.getElementById('photoModalClose');
  const photoModalBody = document.getElementById('photoModalBody');

  let pendingFilesData = [];
  APP_STATE.galleryPhotos = await CCCStorage.get(STORAGE_KEY, []);

  function renderMultiPreview() {
    if (!previewWrap) return;
    const urlVal = sanitizeImageUrl(urlInput?.value);
    const items = [...pendingFilesData];
    if (urlVal) items.push(urlVal);

    if (items.length === 0) {
      previewWrap.hidden = true;
      previewWrap.innerHTML = '';
      return;
    }

    previewWrap.hidden = false;
    previewWrap.innerHTML = items
      .map((src, i) => `<img src="${escapeHtml(src)}" alt="Ảnh xem trước ${i + 1}">`)
      .join('');
  }

  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      pendingFilesData = [];
      for (const file of files) {
        try {
          const dataUrl = await compressImageFile(file);
          pendingFilesData.push(dataUrl);
        } catch (err) {
          alert(err.message);
        }
      }
      renderMultiPreview();
    });
  }

  if (urlInput) {
    urlInput.addEventListener('input', renderMultiPreview);
  }

  if (aiSuggestBtn) {
    aiSuggestBtn.addEventListener('click', () => {
      if (!window.cuongChanChatAI || !captionEl) return;
      captionEl.value = window.cuongChanChatAI.suggestPhotoCaption(titleEl?.value, addressEl?.value);
      if (statusEl) {
        statusEl.style.color = 'var(--forest)';
        statusEl.textContent = '✨ AI Chú Cường đã gợi ý chú thích cho ảnh!';
      }
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = titleEl.value.trim();
      const urlVal = sanitizeImageUrl(urlInput?.value);
      const imagesToSave = [...pendingFilesData];
      if (urlVal) imagesToSave.push(urlVal);

      if (imagesToSave.length === 0) {
        alert('Vui lòng chọn ít nhất 1 hình ảnh từ máy hoặc nhập đường link ảnh hợp lệ.');
        return;
      }

      const author = authorEl.value.trim() || 'Bạn đọc Chân Chất';
      const phone = phoneEl.value.trim();
      const address = addressEl.value.trim();
      const caption = captionEl.value.trim() || 'Một khoảnh khắc đẹp được lưu giữ tại góc nhỏ Cường Chân Chất.';
      const dateStr = formatNowDate();

      imagesToSave.forEach((imgSrc, idx) => {
        APP_STATE.galleryPhotos.unshift({
          id: Date.now() + idx,
          isDefault: false,
          title: imagesToSave.length > 1 ? `${title} (${idx + 1})` : title,
          author,
          phone,
          address,
          caption,
          date: dateStr,
          image: imgSrc
        });
      });

      await CCCStorage.set(STORAGE_KEY, APP_STATE.galleryPhotos);
      form.reset();
      pendingFilesData = [];
      renderMultiPreview();
      renderGallery();
      APP_STATE.refreshDataStats();

      if (statusEl) {
        statusEl.style.color = 'var(--forest)';
        statusEl.textContent = `✅ Đã lưu ${imagesToSave.length} hình ảnh vào Thư viện ảnh thành công!`;
      }
    });
  }

  function openLightbox(photo) {
    if (!photoModal || !photoModalBody) return;
    const safeSrc = sanitizeImageUrl(photo.image);
    const metaLines = [];
    if (photo.author) metaLines.push(`<span>👤 ${escapeHtml(photo.author)}</span>`);
    if (photo.address) metaLines.push(`<span>📍 ${escapeHtml(photo.address)}</span>`);
    if (photo.phone) metaLines.push(`<span>📞 ${escapeHtml(photo.phone)}</span>`);
    if (photo.date) metaLines.push(`<span>🕒 ${escapeHtml(photo.date)}</span>`);

    photoModalBody.innerHTML = `
      <img class="lightbox-img" src="${escapeHtml(safeSrc)}" alt="${escapeHtml(photo.title)}">
      <h2 style="font-size: 24px; margin-bottom: 10px;">${escapeHtml(photo.title)}</h2>
      <div class="meta-bar" style="flex-wrap: wrap; margin-bottom: 16px;">${metaLines.join(' <span>•</span> ')}</div>
      <p style="font-size: 16.5px;">${escapeHtml(photo.caption)}</p>
      <div style="margin-top: 18px; display: flex; gap: 10px; flex-wrap: wrap;">
        <a class="btn btn-gold" href="${escapeHtml(safeSrc)}" download="anh-cuong-chan-chat.jpg">📥 Tải ảnh về máy</a>
      </div>
    `;
    photoModal.classList.add('open');
    photoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!photoModal) return;
    photoModal.classList.remove('open');
    photoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (photoModalClose) photoModalClose.addEventListener('click', closeLightbox);
  if (photoModal) {
    photoModal.addEventListener('click', (e) => {
      if (e.target === photoModal) closeLightbox();
    });
  }

  function renderGallery() {
    if (!grid) return;
    grid.innerHTML = '';

    const items = [...APP_STATE.galleryPhotos, ...DEFAULT_PHOTOS];
    items.forEach(photo => {
      const safeSrc = sanitizeImageUrl(photo.image);
      const card = document.createElement('article');
      card.className = 'photo-card';
      card.innerHTML = `
        <div class="photo-thumb" data-open-photo="${escapeHtml(photo.id)}">
          <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(photo.title)}" loading="lazy">
          <span class="photo-badge">${photo.isDefault ? '🌿 Khoảnh khắc mẫu' : '📸 Ảnh đóng góp'}</span>
        </div>
        <div class="photo-card-body">
          <h3>${escapeHtml(photo.title)}</h3>
          <div class="photo-card-meta">
            ${photo.author ? `<span>👤 ${escapeHtml(photo.author)}</span>` : ''}
            ${photo.address ? `<span>📍 ${escapeHtml(photo.address)}</span>` : ''}
            ${photo.phone ? `<span>📞 ${escapeHtml(photo.phone)}</span>` : ''}
          </div>
          <p class="photo-card-caption">${escapeHtml(photo.caption)}</p>
          <div class="photo-card-footer">
            <button type="button" class="read-btn" data-open-photo="${escapeHtml(photo.id)}">Xem ảnh lớn ↗</button>
            ${photo.isDefault
              ? `<span class="read-time">${escapeHtml(photo.date)}</span>`
              : `<button type="button" class="icon-action-btn delete" data-delete-photo="${escapeHtml(photo.id)}" title="Xóa ảnh">🗑️ Xóa</button>`}
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('[data-open-photo]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-open-photo');
        const found = items.find(p => String(p.id) === String(id));
        if (found) openLightbox(found);
      });
    });

    grid.querySelectorAll('[data-delete-photo]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-delete-photo');
        if (!confirm('Bạn muốn xóa hình ảnh này khỏi Thư viện chứ?')) return;
        APP_STATE.galleryPhotos = APP_STATE.galleryPhotos.filter(p => String(p.id) !== String(id));
        await CCCStorage.set(STORAGE_KEY, APP_STATE.galleryPhotos);
        renderGallery();
        APP_STATE.refreshDataStats();
      });
    });
  }

  APP_STATE.renderGallery = renderGallery;
  renderGallery();
}

// ==========================================
// 7. SỔ TAY BIẾT ƠN TƯƠNG TÁC (GRATITUDE JOURNAL)
// ==========================================
function initGratitudeJournal() {
  const form = document.getElementById('gratitudeForm');
  const input = document.getElementById('gratitudeInput');
  const list = document.getElementById('gratitudeList');
  if (!form || !input || !list) return;

  const storageKey = 'ccc_gratitude_entries_v1';

  function loadEntries() {
    let entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (entries.length === 0) {
      entries = [
        { id: 1, text: 'Biết ơn mỗi sớm mai thức dậy vẫn còn được hít thở bầu không khí trong lành.', date: 'Hôm nay' },
        { id: 2, text: 'Biết ơn những giọt mồ hôi và bước chân kiên trì đã giúp mình về đích 21km Đền Hùng.', date: 'Hôm qua' },
        { id: 3, text: 'Biết ơn bữa cơm đạm bạc cùng người thân và một giấc ngủ bình an.', date: 'Hôm kia' }
      ];
      localStorage.setItem(storageKey, JSON.stringify(entries));
    }
    return entries;
  }

  let entries = loadEntries();

  function renderList() {
    entries = loadEntries();
    list.innerHTML = '';
    entries.forEach(item => {
      const div = document.createElement('div');
      div.className = 'gratitude-item';
      div.innerHTML = `
        <div>
          <span>🌿 ${escapeHtml(item.text)}</span>
          <span class="time">(${escapeHtml(item.date)})</span>
        </div>
        <button type="button" class="delete-btn" data-delete-id="${item.id}" title="Xóa điều này">✕</button>
      `;
      list.appendChild(div);
    });

    list.querySelectorAll('[data-delete-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-delete-id'));
        entries = entries.filter(e => e.id !== id);
        localStorage.setItem(storageKey, JSON.stringify(entries));
        renderList();
        APP_STATE.refreshDataStats();
      });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    entries.unshift({ id: Date.now(), text, date: formatNowDate() });
    localStorage.setItem(storageKey, JSON.stringify(entries));
    input.value = '';
    renderList();
    APP_STATE.refreshDataStats();
  });

  APP_STATE.renderGratitude = renderList;
  renderList();
}

// ==========================================
// 8. HỒ SƠ CHỦ TRANG & FORM KẾT NỐI (SĐT, ĐỊA CHỈ, ẢNH, LỜI NHẮN)
// ==========================================
async function initProfileAndContacts() {
  const PROFILE_KEY = 'ccc_owner_profile_v1';
  const CONTACTS_KEY = 'ccc_saved_contacts_v1';

  // Owner Profile elements
  const displayNameEl = document.getElementById('displayProfileName');
  const displayViewEl = document.getElementById('profileDisplayView');
  const toggleEditBtn = document.getElementById('toggleEditProfileBtn');
  const profileForm = document.getElementById('ownerProfileForm');
  const cancelProfileBtn = document.getElementById('cancelProfileEditBtn');
  const profName = document.getElementById('profName');
  const profPhone = document.getElementById('profPhone');
  const profEmail = document.getElementById('profEmail');
  const profAddress = document.getElementById('profAddress');
  const profZalo = document.getElementById('profZalo');
  const profJob = document.getElementById('profJob');
  const profAvatarFile = document.getElementById('profAvatarFile');
  const profBio = document.getElementById('profBio');
  const avatarSlot = document.getElementById('profileAvatarSlot');
  const avatarImg = document.getElementById('profileAvatarImg');
  const storyQuickEl = document.getElementById('storyProfileQuickInfo');

  // Contact Form elements
  const contactForm = document.getElementById('messageForm');
  const formNote = document.getElementById('formNote');
  const contactImgInput = document.getElementById('contactImageInput');
  const contactImgPreviewWrap = document.getElementById('contactImagePreviewWrap');
  const contactImgPreview = document.getElementById('contactImagePreview');
  const removeContactImgBtn = document.getElementById('removeContactImageBtn');
  const savedListEl = document.getElementById('savedContactsList');
  const savedCountEl = document.getElementById('savedContactsCount');

  let pendingProfileAvatar = '';
  let pendingContactImage = '';

  const savedProfile = await CCCStorage.get(PROFILE_KEY, null);
  APP_STATE.profile = savedProfile ? { ...DEFAULT_PROFILE, ...savedProfile } : { ...DEFAULT_PROFILE };
  APP_STATE.savedContacts = await CCCStorage.get(CONTACTS_KEY, []);

  function renderProfile() {
    const p = APP_STATE.profile;
    if (displayNameEl) displayNameEl.textContent = p.name || DEFAULT_PROFILE.name;

    if (displayViewEl) {
      const rows = [
        { label: '📞 Điện thoại', val: p.phone },
        { label: '📍 Địa chỉ', val: p.address },
        { label: '✉️ Email', val: p.email },
        { label: '💬 Zalo / MXH', val: p.zalo },
        { label: '🌿 Giới thiệu', val: p.job },
        { label: '📝 Ghi chú thêm', val: p.bio }
      ];
      displayViewEl.innerHTML = rows.map(r => `
        <div class="profile-detail-row">
          <span class="profile-detail-label">${r.label}</span>
          <span class="profile-detail-val ${r.val ? '' : 'empty'}">
            ${r.val ? escapeHtml(r.val) : 'Chưa bổ sung — bấm "Bổ sung / Sửa" để thêm'}
          </span>
        </div>
      `).join('');
    }

    const safeAvatar = sanitizeImageUrl(p.avatar);
    if (avatarSlot && avatarImg) {
      if (safeAvatar) {
        avatarImg.src = safeAvatar;
        avatarSlot.hidden = false;
      } else {
        avatarSlot.hidden = true;
      }
    }

    if (storyQuickEl) {
      const quickLines = [];
      if (p.phone) quickLines.push(`<span>📞 ${escapeHtml(p.phone)}</span>`);
      if (p.address) quickLines.push(`<span>📍 ${escapeHtml(p.address)}</span>`);
      if (p.email) quickLines.push(`<span>✉️ ${escapeHtml(p.email)}</span>`);
      storyQuickEl.innerHTML = quickLines.join('');
    }
  }

  function openProfileEditor(show) {
    if (!profileForm || !displayViewEl) return;
    profileForm.hidden = !show;
    displayViewEl.hidden = show;
    if (show) {
      const p = APP_STATE.profile;
      profName.value = p.name || '';
      profPhone.value = p.phone || '';
      profEmail.value = p.email || '';
      profAddress.value = p.address || '';
      profZalo.value = p.zalo || '';
      profJob.value = p.job || '';
      profBio.value = p.bio || '';
      pendingProfileAvatar = p.avatar || '';
    }
  }

  if (toggleEditBtn) {
    toggleEditBtn.addEventListener('click', () => {
      const isHidden = profileForm ? profileForm.hidden : true;
      openProfileEditor(isHidden);
    });
  }

  if (cancelProfileBtn) {
    cancelProfileBtn.addEventListener('click', () => openProfileEditor(false));
  }

  if (profAvatarFile) {
    profAvatarFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        pendingProfileAvatar = await compressImageFile(file, 600, 0.85);
      } catch (err) {
        alert(err.message);
      }
    });
  }

  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      APP_STATE.profile = {
        name: profName.value.trim() || DEFAULT_PROFILE.name,
        phone: profPhone.value.trim(),
        email: profEmail.value.trim(),
        address: profAddress.value.trim(),
        zalo: profZalo.value.trim(),
        job: profJob.value.trim(),
        bio: profBio.value.trim(),
        avatar: pendingProfileAvatar
      };
      await CCCStorage.set(PROFILE_KEY, APP_STATE.profile);
      renderProfile();
      openProfileEditor(false);
      APP_STATE.refreshDataStats();
    });
  }

  // Contact image preview
  function setContactImagePreview(src) {
    const safe = sanitizeImageUrl(src);
    pendingContactImage = safe;
    if (safe && contactImgPreview && contactImgPreviewWrap) {
      contactImgPreview.src = safe;
      contactImgPreviewWrap.hidden = false;
    } else if (contactImgPreviewWrap) {
      contactImgPreviewWrap.hidden = true;
      if (contactImgPreview) contactImgPreview.src = '';
    }
  }

  if (contactImgInput) {
    contactImgInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, 900, 0.82);
        setContactImagePreview(dataUrl);
      } catch (err) {
        alert(err.message);
      }
    });
  }

  if (removeContactImgBtn) {
    removeContactImgBtn.addEventListener('click', () => {
      if (contactImgInput) contactImgInput.value = '';
      setContactImagePreview('');
    });
  }

  function renderSavedContacts() {
    if (!savedListEl) return;
    const list = APP_STATE.savedContacts;
    if (savedCountEl) savedCountEl.textContent = String(list.length);

    if (list.length === 0) {
      savedListEl.innerHTML = `<p style="color: var(--muted); font-size: 13.5px; margin: 0;">Chưa có thông tin nào được lưu. Khi bạn gửi form ở trên, thông tin sẽ hiển thị gọn gàng tại đây.</p>`;
      return;
    }

    savedListEl.innerHTML = '';
    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'saved-contact-item';
      const meta = [];
      if (item.phone) meta.push(`<span>📞 ${escapeHtml(item.phone)}</span>`);
      if (item.address) meta.push(`<span>📍 ${escapeHtml(item.address)}</span>`);
      if (item.email) meta.push(`<span>✉️ ${escapeHtml(item.email)}</span>`);
      if (item.extraInfo) meta.push(`<span>ℹ️ ${escapeHtml(item.extraInfo)}</span>`);
      const safeImg = sanitizeImageUrl(item.image);

      card.innerHTML = `
        <div class="saved-contact-top">
          <strong>${escapeHtml(item.name)}</strong>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size: 11.5px; color: var(--muted);">${escapeHtml(item.date)}</span>
            <button type="button" class="icon-action-btn delete" data-delete-contact="${item.id}" title="Xóa mục này">✕</button>
          </div>
        </div>
        <div class="saved-contact-meta">${meta.join('')}</div>
        <p style="margin: 0; color: var(--ink); line-height: 1.55;">${escapeHtml(item.message)}</p>
        ${safeImg ? `<img class="saved-contact-img" src="${escapeHtml(safeImg)}" alt="Ảnh đính kèm từ ${escapeHtml(item.name)}">` : ''}
      `;
      savedListEl.appendChild(card);
    });

    savedListEl.querySelectorAll('[data-delete-contact]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.getAttribute('data-delete-contact'));
        APP_STATE.savedContacts = APP_STATE.savedContacts.filter(c => c.id !== id);
        await CCCStorage.set(CONTACTS_KEY, APP_STATE.savedContacts);
        renderSavedContacts();
        APP_STATE.refreshDataStats();
      });
    });
  }

  if (contactForm && formNote) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const address = document.getElementById('address')?.value.trim() || '';
      const extraInfo = document.getElementById('extraInfo')?.value.trim() || '';
      const message = document.getElementById('message').value.trim();
      if (!name || !message) return;

      const entry = {
        id: Date.now(),
        name,
        phone,
        email,
        address,
        extraInfo,
        message,
        image: pendingContactImage,
        date: formatNowDate()
      };

      APP_STATE.savedContacts.unshift(entry);
      await CCCStorage.set(CONTACTS_KEY, APP_STATE.savedContacts);
      renderSavedContacts();
      APP_STATE.refreshDataStats();

      const output = [
        'THÔNG TIN & LỜI NHẮN GỬI CƯỜNG CHÂN CHẤT',
        `Thời gian: ${new Date().toLocaleString('vi-VN')}`,
        `Họ tên: ${name}`,
        `Số điện thoại: ${phone || '(Chưa cung cấp)'}`,
        `Địa chỉ: ${address || '(Chưa cung cấp)'}`,
        `Email: ${email || '(Chưa cung cấp)'}`,
        `Thông tin thêm: ${extraInfo || '(Không)'}`,
        'Nội dung chia sẻ:',
        message,
        '-----------------------------------',
        'Chúc bạn luôn an nhiên và vững vàng!'
      ].join('\n');

      formNote.style.color = 'var(--forest)';
      formNote.innerHTML = `<strong>Đã lưu thông tin thành công!</strong> Cảm ơn <strong>${escapeHtml(name)}</strong> đã kết nối.`;

      const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `thong-tin-${name.toLowerCase().replace(/\s+/g, '-')}.txt`;
      link.textContent = '📥 Tải bản sao thông tin (.txt)';
      link.className = 'btn btn-gold';
      link.style.display = 'inline-block';
      link.style.marginTop = '12px';

      const aiSuggest = document.createElement('button');
      aiSuggest.type = 'button';
      aiSuggest.className = 'btn btn-ai';
      aiSuggest.style.display = 'inline-block';
      aiSuggest.style.marginTop = '12px';
      aiSuggest.style.marginLeft = '8px';
      aiSuggest.textContent = '🤖 Trò chuyện với AI Chú Cường';
      aiSuggest.addEventListener('click', () => {
        if (window.cuongChanChatAI) {
          window.cuongChanChatAI.toggleWindow(true);
          setTimeout(() => window.cuongChanChatAI.sendMessage(`Chào chú Cường, cháu là ${name}. ${message}`), 300);
        }
      });

      formNote.appendChild(document.createElement('br'));
      formNote.appendChild(link);
      formNote.appendChild(aiSuggest);

      contactForm.reset();
      setContactImagePreview('');
    });
  }

  APP_STATE.renderProfile = renderProfile;
  APP_STATE.renderSavedContacts = renderSavedContacts;
  renderProfile();
  renderSavedContacts();
}

// ==========================================
// 9. SAO LƯU & KHÔI PHỤC DỮ LIỆU (.JSON)
// ==========================================
function initDataSync() {
  const statsEl = document.getElementById('dataStatsSummary');
  const exportBtn = document.getElementById('exportDataBtn');
  const importInput = document.getElementById('importDataInput');

  function refreshDataStats() {
    if (!statsEl) return;
    const gratitude = JSON.parse(localStorage.getItem('ccc_gratitude_entries_v1') || '[]');
    statsEl.textContent =
      `${APP_STATE.userPosts.length} bài viết mới · ` +
      `${APP_STATE.galleryPhotos.length} hình ảnh tải lên · ` +
      `${APP_STATE.savedContacts.length} thông tin liên hệ · ` +
      `${gratitude.length} dòng biết ơn`;
  }

  APP_STATE.refreshDataStats = refreshDataStats;
  refreshDataStats();

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const payload = {
        version: '1.1',
        exportedAt: new Date().toISOString(),
        profile: APP_STATE.profile,
        userPosts: APP_STATE.userPosts,
        galleryPhotos: APP_STATE.galleryPhotos,
        savedContacts: APP_STATE.savedContacts,
        gratitudeEntries: JSON.parse(localStorage.getItem('ccc_gratitude_entries_v1') || '[]')
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cuongchanchat-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          if (data.profile) {
            APP_STATE.profile = { ...DEFAULT_PROFILE, ...data.profile };
            await CCCStorage.set('ccc_owner_profile_v1', APP_STATE.profile);
          }
          if (Array.isArray(data.userPosts)) {
            APP_STATE.userPosts = data.userPosts;
            await CCCStorage.set('ccc_user_posts_v1', APP_STATE.userPosts);
          }
          if (Array.isArray(data.galleryPhotos)) {
            APP_STATE.galleryPhotos = data.galleryPhotos;
            await CCCStorage.set('ccc_gallery_photos_v1', APP_STATE.galleryPhotos);
          }
          if (Array.isArray(data.savedContacts)) {
            APP_STATE.savedContacts = data.savedContacts;
            await CCCStorage.set('ccc_saved_contacts_v1', APP_STATE.savedContacts);
          }
          if (Array.isArray(data.gratitudeEntries)) {
            localStorage.setItem('ccc_gratitude_entries_v1', JSON.stringify(data.gratitudeEntries));
          }

          APP_STATE.renderProfile?.();
          APP_STATE.renderPosts?.();
          APP_STATE.renderGallery?.();
          APP_STATE.renderSavedContacts?.();
          APP_STATE.renderGratitude?.();
          refreshDataStats();
          alert('✅ Đã khôi phục toàn bộ thông tin, hình ảnh và bài viết từ bản sao lưu!');
        } catch (err) {
          alert('❌ Tệp sao lưu không đúng định dạng JSON hợp lệ.');
        } finally {
          importInput.value = '';
        }
      };
      reader.readAsText(file, 'utf-8');
    });
  }
}
