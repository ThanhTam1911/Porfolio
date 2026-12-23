export interface NavItem {
  id: string;
  label: string;
}

export interface ProjectDetailBullet {
  label: string;
  value: string;
}

export interface AcademicSubProject {
  id: 'churn' | 'bnpl';
  tabLabel: string;
  title: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string;
  placeholderLabel?: string;
  isIllustration?: boolean;
}

export interface ProjectItem {
  id: 'video-studio' | 'academic' | 'stock-scanner' | 'spendai';
  title: string;
  status: string;
  subtitle?: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string;
  placeholderLabel?: string;
  isIllustration?: boolean;
  bullets: ProjectDetailBullet[];
  lesson?: string;
  subProjects?: AcademicSubProject[];
  pipelineSteps?: string[];
  scannerLayers?: string[];
  spendAiTags?: string[];
}

export interface JourneyMilestone {
  id: string;
  title: string;
  period?: string;
  description: string;
  lesson?: string;
  imageUrl: string | null;
  imageAlt: string;
  placeholderFile?: string;
  isFuture?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  displayValue: string;
  numericTarget?: number;
  decimals?: number;
  suffix?: string;
  imageUrl: string | null;
  imageAlt: string;
  placeholderText: string;
}

export interface PerspectivePost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
}

export interface SocialLinkItem {
  id: 'email' | 'zalo' | 'facebook' | 'phone';
  label: string;
  href: string;
}

export const SITE_META = {
  monogram: 'ĐTT',
  fullName: 'Đỗ Thành Tâm',
  copyright: '© 2026 Đỗ Thành Tâm',
  email: 'dothanhtam191105@gmail.com',
  zaloUrl: 'https://zalo.me/84862654108',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61594601095281',
  /** Hide "Tải CV" button while CV-Do-Thanh-Tam.pdf has not been uploaded to public/ */
  cvUrl: null as string | null,
};

export const HERO_DATA = {
  eyebrow: 'FinTech · Phân tích dữ liệu · AI Automation',
  name: 'Đỗ Thành Tâm',
  paragraphs: [
    'Xin chào, mình là Thành Tâm, một người trẻ đang trên hành trình khám phá cách thế giới vận hành, từ những con số trong tài chính đến những suy nghĩ và hành vi đằng sau mỗi quyết định của con người.',
    'Mình có hứng thú với việc tìm hiểu những vấn đề phức tạp, kết nối các ý tưởng và biến chúng thành những thứ hữu ích. Tài chính là điểm khởi đầu, công nghệ và dữ liệu là những công cụ mình đang học cách sử dụng để hiểu và giải quyết vấn đề.',
    'Mình không nghĩ bản thân đã có một hình hài hoàn chỉnh. Mình vẫn đang học, thử nghiệm, thay đổi và tìm kiếm con đường phù hợp với mình.',
  ],
  quote:
    '“Nước không có hình dạng nhất định. Thứ quyết định hình dạng của nó là vật chứa nó.”',
  portraitUrl: './src/assets/images/hero_designer_portrait_1794835364492.jpg',
  portraitAlt: 'Chân dung Đỗ Thành Tâm',
};

export const ABOUT_DATA = {
  headingPrefix: 'Mình là nơi giao thoa giữa hai dòng chảy: ',
  highlightFinance: 'tài chính',
  headingMiddle: ' và ',
  highlightTech: 'công nghệ',
  imageUrl: './src/assets/images/beyond_work_quiet_moment_1797862990446.jpg',
  imageAlt: 'Không gian học tập và nghiên cứu của Đỗ Thành Tâm (Minh họa)',
  isIllustration: true,
  paragraphs: [
    'Mình đang học tại Đại học Tài chính – Marketing (UFM) với chuyên ngành “Công nghệ tài chính” (Fintech).',
    'Mình đến với FinTech từ sự quan tâm đến tài chính, nhưng càng học, mình càng nhận ra bản thân còn hứng thú với nhiều điều khác: công nghệ, dữ liệu, tâm lý con người và cách mọi thứ kết nối với nhau.',
    'Mình thích tìm hiểu những điều chưa biết, đặt câu hỏi về những gì đang diễn ra và thử nhìn một vấn đề từ nhiều góc độ khác nhau. Đôi khi, một ý tưởng về công nghệ lại bắt đầu từ việc quan sát một thói quen của con người; một bài toán tài chính lại khiến mình tò mò về tâm lý đằng sau một quyết định.',
  ],
  thinkingTitle: 'Cách mình nghĩ',
  thinkingPrinciples: [
    {number: '01', text: 'Hỏi trước, tin sau.'},
    {number: '02', text: 'Tìm nguyên nhân gốc thay vì học thuộc công thức.'},
    {number: '03', text: 'Ý tưởng phải đứng được trước dữ liệu.'},
    {number: '04', text: 'Sẵn sàng sửa khi bằng chứng cho thấy mình sai.'},
  ],
  valuesTitle: 'Điều mình giữ',
  values: ['Chăm chỉ', 'Trung thực', 'Tự học', 'Không bỏ dở'],
};

export const PROJECTS_DATA = {
  intro: 'Từ ý tưởng đến thứ chạy được. Mỗi dự án đều ghi rõ đang ở mức nào.',
  items: [
    {
      id: 'video-studio',
      title: 'Video Studio',
      status: 'Đã xây dựng và vận hành thử nghiệm',
      subtitle: 'Hệ thống tự động hóa quy trình sản xuất video tài chính',
      description:
        'Xây dựng hệ thống hỗ trợ tạo video từ kịch bản, hướng đến việc duy trì phong cách thể hiện và chất lượng nội dung nhất quán giữa các video.',
      imageUrl: './assets/aistudio/Screenshot_2026-11-17_122737_0b69cfdf.png',
      imageAlt: 'Ảnh chụp màn hình hệ thống Video Studio',
      isIllustration: false,
      pipelineSteps: [
        'Kịch bản',
        'Phản biện',
        'Chia cảnh',
        'Giọng đọc',
        'Dựng',
      ],
      bullets: [
        {
          label: 'Vấn đề',
          value:
            'Sản xuất video thủ công tốn thời gian, khó duy trì tần suất và sự nhất quán trong nội dung.',
        },
        {
          label: 'Cách làm',
          value:
            'Thiết kế quy trình gồm các bước xử lý kịch bản, phản biện nội dung, chia cảnh, tạo giọng đọc tiếng Việt và dựng video.',
        },
        {
          label: 'Công nghệ',
          value: 'n8n, API và các công cụ AI.',
        },
        {
          label: 'Vai trò',
          value:
            'Tự thiết kế quy trình, kết nối các thành phần và xây dựng hệ thống thông qua Vibe Coding.',
        },
        {
          label: 'Kết quả',
          value:
            'Hệ thống có thể tiếp nhận kịch bản và tạo ra video theo quy trình đã thiết lập.',
        },
      ],
      lesson:
        'Điều mình học được: Một sản phẩm hữu ích không chỉ cần tạo ra kết quả, mà còn cần một quy trình đủ ổn định để có thể lặp lại.',
    },
    {
      id: 'academic',
      title: 'Dự án học thuật',
      status: 'Phân tích dữ liệu và mô hình tài chính',
      subtitle: 'Các dự án thực hiện trong quá trình học ngành Công nghệ Tài chính',
      description:
        'Các dự án thực hiện trong quá trình học ngành Công nghệ Tài chính',
      imageUrl: './src/assets/images/regenerated_image_1794894803877.png',
      imageAlt: 'Kết quả mô hình Customer Churn Prediction',
      subProjects: [
        {
          id: 'churn',
          tabLabel: 'Churn',
          title: 'Dự báo khách hàng rời bỏ (Customer Churn Prediction)',
          description:
            'Sử dụng bộ dữ liệu ngân hàng mô phỏng bằng GAN với khoảng 100.000 quan sát. Thực hiện tiền xử lý, so sánh các mô hình Logistic Regression, Decision Tree, Random Forest và XGBoost; sử dụng SHAP để giải thích kết quả và K-Means để phân nhóm khách hàng, từ đó đề xuất phương án giữ chân phù hợp.',
          imageUrl: './src/assets/images/regenerated_image_1794894803877.png',
          imageAlt: 'Ảnh chụp Colab mô hình Decision Tree cho dự báo rời bỏ khách hàng',
          isIllustration: false,
        },
        {
          id: 'bnpl',
          tabLabel: 'BNPL',
          title: 'Đánh giá rủi ro tín dụng BNPL',
          description:
            'Nghiên cứu xây dựng thẻ điểm tín dụng kết hợp LightGBM và Logistic Regression. Các nội dung thực hiện gồm lựa chọn biến, mã hóa WOE và xây dựng quy trình huấn luyện mô hình.',
          imageUrl: null,
          imageAlt: 'Ảnh thẻ điểm rủi ro tín dụng BNPL đang cập nhật',
          placeholderLabel: 'bnpl.webp',
        },
      ],
      bullets: [
        {
          label: 'Trọng tâm',
          value:
            'Phân tích dữ liệu, xây dựng mô hình dự báo và diễn giải kết quả.',
        },
        {
          label: 'Công cụ',
          value:
            'Python, Pandas, Scikit-learn và các thư viện phân tích dữ liệu liên quan.',
        },
      ],
      lesson:
        'Điều mình học được: Mô hình không chỉ cần dự báo tốt mà còn phải có khả năng giải thích và hỗ trợ quá trình ra quyết định.',
    },
    {
      id: 'stock-scanner',
      title: 'VN Stock Scanner',
      status: 'Công cụ cá nhân',
      subtitle: 'Công cụ hỗ trợ sàng lọc và đánh giá cổ phiếu',
      description:
        'Xây dựng một công cụ phục vụ quá trình nghiên cứu thị trường và tìm kiếm cổ phiếu tiềm năng, giúp hệ thống hóa các tiêu chí đánh giá thay vì phải kiểm tra từng mã một cách thủ công.',
      imageUrl: './src/assets/images/project_stock_scanner_1797862993708.jpg',
      imageAlt: 'Hình minh họa công cụ sàng lọc cổ phiếu VN Stock Scanner',
      isIllustration: true,
      scannerLayers: ['Vĩ mô', 'Cơ bản', 'Kỹ thuật', 'Đánh giá tổng hợp'],
      bullets: [
        {
          label: 'Cách tiếp cận',
          value:
            'Kết hợp bốn nhóm tiêu chí gồm vĩ mô, cơ bản, kỹ thuật và đánh giá tổng hợp.',
        },
        {
          label: 'Mục đích',
          value:
            'Hỗ trợ lọc cổ phiếu, thu hẹp danh sách theo dõi và phục vụ quá trình nghiên cứu cá nhân.',
        },
        {
          label: 'Trạng thái',
          value: 'Nguyên mẫu nghiên cứu, tiếp tục hoàn thiện.',
        },
      ],
      lesson:
        'Điều mình học được: Công cụ tốt không thay thế tư duy của người sử dụng, mà giúp họ tiếp cận thông tin có hệ thống hơn.',
    },
    {
      id: 'spendai',
      title: 'SpendAI',
      status: 'Ý tưởng khởi nghiệp nhóm',
      description:
        'Ứng dụng quản lý chi tiêu cá nhân với định hướng sử dụng AI để đọc hóa đơn, theo dõi dòng tiền, cảnh báo mức chi tiêu an toàn hằng ngày và hỗ trợ người dùng thông qua chatbot tài chính.',
      imageUrl: './src/assets/images/project_spendai_concept_1797862991692.jpg',
      imageAlt: 'Hình minh họa ý tưởng ứng dụng SpendAI',
      isIllustration: true,
      spendAiTags: [
        'Đọc hóa đơn',
        'Theo dõi dòng tiền',
        'Cảnh báo chi tiêu',
        'Chatbot tài chính',
      ],
      bullets: [
        {
          label: 'Vai trò',
          value:
            'CFO, phụ trách phân tích dòng tiền và các vấn đề tài chính của dự án.',
        },
        {
          label: 'Trạng thái',
          value: 'Giai đoạn ý tưởng.',
        },
      ],
    },
  ] as ProjectItem[],
};

export const JOURNEY_DATA: JourneyMilestone[] = [
  {
    id: 'ufm',
    title: 'Nền tảng · Đại học Tài chính – Marketing (UFM)',
    description:
      'Theo học ngành Công nghệ Tài chính, tập trung vào tài chính, thị trường vốn và phân tích dữ liệu. GPA: 3.43/4.00.',
    lesson:
      'Hiểu công nghệ là điểm khởi đầu, biết cách ứng dụng nó để giải quyết bài toán thực tế mới là điều quan trọng.',
    imageUrl: null,
    imageAlt: 'Đại học Tài chính – Marketing (UFM)',
    placeholderFile: 'ufm.webp',
  },
  {
    id: 'vietcombank',
    title: 'Kiến tập · Vietcombank – Phòng giao dịch Nhà Bè',
    description:
      'Tìm hiểu cách khách hàng sử dụng VCB Digibank và thực hiện báo cáo phân tích về trải nghiệm sử dụng dịch vụ ngân hàng số.',
    lesson:
      'Một sản phẩm số chỉ thực sự có giá trị khi người dùng cảm thấy tiện lợi và tin tưởng khi sử dụng.',
    imageUrl:
      './assets/aistudio/1783499558538_143854744692555046_7155919721538989719_df94c6cd556014dff04c9e54b358400a_50744c82.jpg',
    imageAlt: 'Kiến tập tại Vietcombank – Phòng giao dịch Nhà Bè',
  },
  {
    id: 'securities',
    title: 'Trải nghiệm ngành chứng khoán · VPS & KBSV',
    period: '09/2026 – 12/2026',
    description:
      'Tham gia các hoạt động phân tích và tư vấn đầu tư tại VPS, nghiên cứu nhóm ngành thép, mô phỏng danh mục đầu tư và tìm hiểu chuyển đổi số trong hoạt động tư vấn. Sau đó, tiếp tục trải nghiệm công việc môi giới tại KBSV, tìm hiểu nhu cầu nhà đầu tư và học cách ứng dụng công nghệ vào công việc cùng với phòng ban Digital Customer Centre',
    lesson:
      'Phân tích cần có cơ sở, nhưng để tạo ra giá trị còn phải hiểu người sử dụng những phân tích đó.',
    imageUrl: null,
    imageAlt: 'Trải nghiệm ngành chứng khoán tại VPS & KBSV',
    placeholderFile: 'securities.webp',
  },
  {
    id: 'next',
    title: 'Chặng tiếp theo · Tốt nghiệp dự kiến 04/2027',
    description:
      'Tiếp tục hoàn thiện kiến thức, tích lũy trải nghiệm và khám phá hướng đi phù hợp giữa tài chính, công nghệ và dữ liệu.',
    imageUrl: null,
    imageAlt: 'Chặng tiếp theo',
    isFuture: true,
  },
];

const ACHIEVEMENTS_BASE: AchievementItem[] = [
  {
    id: 'gpa',
    title: 'GPA ngành FinTech',
    displayValue: '3.43 / 4.00',
    numericTarget: 3.43,
    decimals: 2,
    suffix: ' / 4.00',
    imageUrl: null,
    imageAlt: 'Bảng điểm GPA ngành FinTech',
    placeholderText: 'Ảnh đang cập nhật',
  },
  {
    id: 'toeic-lr',
    title: 'TOEIC Listening & Reading',
    displayValue: '680 / 990',
    numericTarget: 680,
    decimals: 0,
    suffix: ' / 990',
    imageUrl: null,
    imageAlt: 'Phiếu điểm TOEIC Listening & Reading',
    placeholderText: 'Ảnh đang cập nhật',
  },
  {
    id: 'toeic-sw',
    title: 'TOEIC Speaking & Writing',
    displayValue: '320 / 400',
    numericTarget: 320,
    decimals: 0,
    suffix: ' / 400',
    imageUrl: null,
    imageAlt: 'Phiếu điểm TOEIC Speaking & Writing',
    placeholderText: 'Ảnh đang cập nhật',
  },
  {
    id: 'mos-word',
    title: 'MOS Word',
    displayValue: '1000 / 1000',
    numericTarget: 1000,
    decimals: 0,
    suffix: ' / 1000',
    imageUrl: null,
    imageAlt: 'Chứng chỉ MOS Word',
    placeholderText: 'Ảnh đang cập nhật',
  },
  {
    id: 'mos-excel',
    title: 'MOS Excel',
    displayValue: '980 / 1000',
    numericTarget: 980,
    decimals: 0,
    suffix: ' / 1000',
    imageUrl: null,
    imageAlt: 'Chứng chỉ MOS Excel',
    placeholderText: 'Ảnh đang cập nhật',
  },
  {
    id: 'blockchain',
    title: 'Blockchain Fundamentals',
    displayValue: 'Hoàn thành',
    imageUrl: null,
    imageAlt: 'Chứng chỉ Blockchain Fundamentals',
    placeholderText: 'Ảnh đang cập nhật',
  },
];

// Ảnh minh chứng: đặt vào src/assets/minh-chung/, tên file trùng id (vd: toeic-lr.jpg)
const PROOF_IMAGES = import.meta.glob('../assets/minh-chung/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const ACHIEVEMENTS_DATA: AchievementItem[] = ACHIEVEMENTS_BASE.map((item) => {
  const path = Object.keys(PROOF_IMAGES).find(
    (p) => p.split('/').pop()?.replace(/\.\w+$/, '') === item.id,
  );
  return path ? {...item, imageUrl: PROOF_IMAGES[path]} : item;
});

/**
 * Per spec: keep empty until authentic essays written by Đỗ Thành Tâm are provided.
 * When empty, both the Perspectives section and the "Góc nhìn" nav item are hidden.
 */
export const PERSPECTIVE_POSTS: PerspectivePost[] = [];

export const NAV_ITEMS: NavItem[] = [
  {id: 'gioi-thieu', label: 'Giới thiệu'},
  {id: 'du-an', label: 'Dự án'},
  {id: 'hanh-trinh', label: 'Hành trình'},
  {id: 'dau-an', label: 'Dấu ấn'},
  ...(PERSPECTIVE_POSTS.length > 0 ? [{id: 'goc-nhin', label: 'Góc nhìn'}] : []),
  {id: 'lien-he', label: 'Liên hệ'},
];

export const CONTACT_DATA = {
  heading: 'Kết nối và trò chuyện cùng mình',
  body: 'Mình luôn sẵn sàng cho những cuộc trò chuyện và cơ hội kết nối mới. Dù là trao đổi về FinTech, tài chính, công nghệ, phân tích dữ liệu hay đơn giản là chia sẻ một ý tưởng thú vị, mình rất vui được lắng nghe và học hỏi từ bạn.',
  email: SITE_META.email,
  emailLabel: 'Gửi email',
  copyLabel: 'Sao chép',
  copiedLabel: 'Đã chép',
  cvLabel: 'Tải CV',
  socialLinks: [
    {id: 'zalo', label: 'Zalo', href: SITE_META.zaloUrl},
    {id: 'facebook', label: 'Facebook', href: SITE_META.facebookUrl},
  ] as SocialLinkItem[],
};
