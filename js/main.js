document.addEventListener("DOMContentLoaded", function () {
    const selectCourse = document.getElementById("course-select");
    const registrationTableBody = document.getElementById("registration-table-body");
    const btnClearAll = document.getElementById("btn-clear-all");
    const registerForm = document.getElementById("register-form");

    const courseList = document.getElementById("course-list");
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const levelSelect = document.getElementById("level-select");
    const btnReset = document.getElementById("btn-reset");

    const modalTitle = document.getElementById("modal-course-title");
    const modalImg = document.getElementById("modal-course-img");
    const modalCategory = document.getElementById("modal-course-category");
    const modalLevel = document.getElementById("modal-course-level");
    const modalDate = document.getElementById("modal-course-date");
    const modalDetail = document.getElementById("modal-course-detail");
    const modalRegBtn = document.getElementById("modal-reg-btn");

    function getStoredRegistrations() {
        const saved = localStorage.getItem("student-registrations");
        if (!saved) return registrations.slice();

        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : registrations.slice();
        } catch (error) {
            return registrations.slice();
        }
    }

    function saveRegistrations(list) {
        localStorage.setItem("student-registrations", JSON.stringify(list));
    }

    function getCourseTitle(courseId) {
        const course = courses.find(item => item.id === Number(courseId));
        return course ? course.title : "Chưa chọn";
    }

    function removeRegistration(id) {
        const updated = getStoredRegistrations().filter(item => item.id !== id);
        saveRegistrations(updated);
        renderRegistrations();
    }

    function renderRegistrations() {
        if (!registrationTableBody) return;

        const data = getStoredRegistrations();

        if (!data.length) {
            registrationTableBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Chưa có học viên đăng ký nào.</td></tr>';
            return;
        }

        registrationTableBody.innerHTML = data.map((item, index) => `
            <tr>
                <td class="text-center fw-semibold">${index + 1}</td>
                <td>${item.fullname}</td>
                <td>${item.className}</td>
                <td>
                    <div>${item.email}</div>
                    <div class="small text-muted">${item.phone}</div>
                </td>
                <td>${getCourseTitle(item.courseId)}</td>
                <td>${item.note || "-"}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-danger delete-registration-btn" type="button" data-id="${item.id}">Xóa</button>
                </td>
            </tr>
        `).join("");
    }

    function renderCourses() {
        if (!courseList) return;

        const term = (searchInput?.value || "").toLowerCase().trim();
        const selectedCategory = categorySelect?.value || "";
        const selectedLevel = levelSelect?.value || "";

        const filtered = courses.filter(course => {
            const matchText = !term || course.title.toLowerCase().includes(term) || course.shortDescription.toLowerCase().includes(term);
            const matchCategory = !selectedCategory || course.category === selectedCategory;
            const matchLevel = !selectedLevel || course.level === selectedLevel;
            return matchText && matchCategory && matchLevel;
        });

        if (!filtered.length) {
            courseList.innerHTML = '<div class="col-12"><div class="alert alert-warning mb-0">Không tìm thấy khóa học phù hợp.</div></div>';
            return;
        }

        const isHomePage = !searchInput && !categorySelect && !levelSelect;
        const displayedCourses = isHomePage ? filtered.slice(0, 6) : filtered;

        courseList.innerHTML = displayedCourses.map(course => `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card course-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <img src="${course.image}" class="card-img-top" alt="${course.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between gap-2 mb-2">
                            <span class="badge bg-teal-light text-teal">${course.category}</span>
                            <span class="badge bg-orange-light text-orange">${course.level}</span>
                        </div>
                        <h5 class="fw-bold text-dark">${course.title}</h5>
                        <p class="text-muted small flex-grow-1">${course.shortDescription}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="small text-muted"><i class="bi bi-calendar-event me-1"></i>${course.date}</span>
                            <button class="btn btn-outline-teal btn-sm view-course-btn" type="button" data-course-id="${course.id}" data-bs-toggle="modal" data-bs-target="#courseDetailModal">Xem chi tiết</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join("");
    }

    function openCourseModal(courseId) {
        const course = courses.find(item => item.id === Number(courseId));
        if (!course || !modalTitle) return;

        modalTitle.textContent = course.title;
        modalImg.src = course.image;
        modalImg.alt = course.title;
        modalCategory.textContent = course.category;
        modalLevel.textContent = course.level;
        modalDate.textContent = course.date;
        modalDetail.textContent = course.detail;
        modalRegBtn.href = `register.html?courseId=${course.id}`;
    }

    if (selectCourse) {
        courses.forEach(course => {
            const opt = document.createElement("option");
            opt.value = course.id;
            opt.textContent = course.title;
            selectCourse.appendChild(opt);
        });

        const params = new URLSearchParams(window.location.search);
        const selectedCourseId = params.get("courseId");
        if (selectedCourseId) {
            selectCourse.value = selectedCourseId;
        }
    }

    if (registrationTableBody) {
        renderRegistrations();
        registrationTableBody.addEventListener("click", function (event) {
            const button = event.target.closest(".delete-registration-btn");
            if (button) {
                removeRegistration(Number(button.dataset.id));
            }
        });
    }

    if (courseList) {
        renderCourses();
        courseList.addEventListener("click", function (event) {
            const button = event.target.closest(".view-course-btn");
            if (button) {
                openCourseModal(button.dataset.courseId);
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", renderCourses);
    }
    if (categorySelect) {
        categorySelect.addEventListener("change", renderCourses);
    }
    if (levelSelect) {
        levelSelect.addEventListener("change", renderCourses);
    }
    if (btnReset) {
        btnReset.addEventListener("click", function () {
            if (searchInput) searchInput.value = "";
            if (categorySelect) categorySelect.value = "";
            if (levelSelect) levelSelect.value = "";
            renderCourses();
        });
    }

    if (btnClearAll) {
        btnClearAll.addEventListener("click", function () {
            if (confirm("Bạn có chắc muốn xóa toàn bộ danh sách đăng ký?")) {
                saveRegistrations([]);
                renderRegistrations();
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const fullname = document.getElementById("fullname").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const className = document.getElementById("class-name").value.trim();
            const courseId = document.getElementById("course-select").value;
            const note = document.getElementById("note").value.trim();

            if (!fullname || !email || !phone || !className || !courseId) {
                alert("Vui lòng điền đầy đủ các thông tin bắt buộc.");
                return;
            }

            const newRegistration = {
                id: Date.now(),
                fullname,
                email,
                phone,
                className,
                courseId: Number(courseId),
                note,
                createdAt: new Date().toLocaleString("vi-VN")
            };

            const current = getStoredRegistrations();
            current.unshift(newRegistration);
            saveRegistrations(current);

            if (registrationTableBody) {
                renderRegistrations();
            }

            registerForm.reset();
            alert("Đăng ký thành công!");
        });
    }
});