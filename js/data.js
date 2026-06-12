const courses = [
    {
        id: 1,
        title: "HTML5 & CSS3 Căn Bản",
        category: "Frontend",
        level: "Beginner",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
        date: "20/06/2026",
        shortDescription: "Xây dựng giao diện web đẹp mắt với HTML và CSS từ đầu.",
        detail: "Khóa học giúp bạn làm quen với cấu trúc HTML, định dạng CSS, bố cục Flexbox, Grid và cách tạo giao diện responsive cho website."
    },
    {
        id: 2,
        title: "JavaScript DOM & Thao Tác Sự Kiện",
        category: "Frontend",
        level: "Intermediate",
        image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
        date: "25/06/2026",
        shortDescription: "Tăng tốc xử lý tương tác trên trang web bằng JavaScript.",
        detail: "Bạn sẽ học cách truy cập DOM, lắng nghe sự kiện, cập nhật nội dung và tạo trải nghiệm phía người dùng sống động hơn."
    },
    {
        id: 3,
        title: "Bootstrap 5 UI Responsive",
        category: "Frontend",
        level: "Beginner",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
        date: "30/06/2026",
        shortDescription: "Thiết kế giao diện hiện đại và responsive nhanh chóng với Bootstrap.",
        detail: "Khóa học tập trung vào hệ thống lưới, component, navbar, card và cách xây dựng giao diện mobile-first hiệu quả."
    },
    {
        id: 4,
        title: "Thiết Kế UI/UX Trên Figma",
        category: "Design",
        level: "Beginner",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        date: "05/07/2026",
        shortDescription: "Tạo wireframe, prototype và trải nghiệm người dùng chuyên nghiệp.",
        detail: "Học cách tư duy thiết kế, làm sơ đồ luồng, tạo wireframe và prototype trên Figma để trình bày ý tưởng rõ ràng."
    },
    {
        id: 5,
        title: "React JS Căn Bản Đến Nâng Cao",
        category: "Frontend",
        level: "Advanced",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
        date: "10/07/2026",
        shortDescription: "Phát triển ứng dụng web hiện đại với React và hooks.",
        detail: "Từ component, props, state đến hooks, routing và quản lý trạng thái, giúp bạn làm chủ React trong dự án thực tế."
    },
    {
        id: 6,
        title: "Lập Trình Web Mobile-First",
        category: "Frontend",
        level: "Intermediate",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
        date: "15/07/2026",
        shortDescription: "Thiết kế website tối ưu cho điện thoại và tablet trước.",
        detail: "Khóa học hướng dẫn cách xây dựng giao diện web ưu tiên thiết bị di động, tối ưu tốc độ và trải nghiệm người dùng."
    },
    {
        id: 7,
        title: "Git & Quản Lý Mã Nguồn GitHub",
        category: "Tools",
        level: "Intermediate",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
        date: "20/07/2026",
        shortDescription: "Quản lý dự án và làm việc nhóm hiệu quả với Git và GitHub.",
        detail: "Học cách tạo repository, commit, branch, merge, pull request và phối hợp nhóm chuyên nghiệp trên GitHub."
    },
    {
        id: 8,
        title: "Cấu Trúc Dữ Liệu & Giải Thuật JS",
        category: "Frontend",
        level: "Advanced",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80",
        date: "25/07/2026",
        shortDescription: "Nâng cao tư duy thuật toán và tối ưu hiệu năng code.",
        detail: "Khóa học giúp bạn hiểu và áp dụng các cấu trúc dữ liệu phổ biến và thuật toán cơ bản trong JavaScript."
    },
    {
        id: 9,
        title: "Node.js & API Backend Cơ Bản",
        category: "Backend",
        level: "Intermediate",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
        date: "01/08/2026",
        shortDescription: "Xây dựng API và dịch vụ backend với Node.js.",
        detail: "Học cách tạo server, xử lý route, kết nối database và xây dựng API RESTful bằng Node.js."
    },
    {
        id: 10,
        title: "AI Cho Người Mới Bắt Đầu",
        category: "Tools",
        level: "Beginner",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
        date: "05/08/2026",
        shortDescription: "Ứng dụng AI vào công việc và học tập một cách dễ hiểu.",
        detail: "Khóa học giúp bạn làm quen với các công cụ AI phổ biến, cách prompt hiệu quả và ứng dụng vào học tập, làm việc."
    }
];

const registrations = [
    {
        id: 1,
        fullname: "Nguyễn Văn An",
        email: "an@example.com",
        phone: "0912345678",
        className: "24TH",
        courseId: 1,
        note: "Muốn học buổi tối",
        createdAt: "12/06/2026 09:30"
    }
];