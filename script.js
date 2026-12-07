const body = document.body;
		const themeToggle = document.querySelector("#theme-toggle");
		const menuToggle = document.querySelector("#menu-toggle");
		const navLinks = document.querySelector("#nav-links");
		const toast = document.querySelector("#toast");
		let toastTimer;

		document.querySelector("#year").textContent = new Date().getFullYear();

		if (localStorage.getItem("natasya-theme") === "dark") body.classList.remove("light");
		themeToggle.addEventListener("click", () => {
			body.classList.toggle("light");
			localStorage.setItem("natasya-theme", body.classList.contains("light") ? "light" : "dark");
		});

		menuToggle.addEventListener("click", () => {
			const isOpen = navLinks.classList.toggle("open");
			menuToggle.setAttribute("aria-expanded", String(isOpen));
			menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
		});
		navLinks.addEventListener("click", (event) => {
			if (event.target.closest("a")) {
				navLinks.classList.remove("open");
				menuToggle.setAttribute("aria-expanded", "false");
			}
		});

		document.querySelectorAll(".filter-btn").forEach((button) => {
			button.addEventListener("click", () => {
				document.querySelectorAll(".filter-btn").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
				document.querySelectorAll(".project").forEach((project) => {
					project.hidden = button.dataset.filter !== "all" && project.dataset.category !== button.dataset.filter;
				});
			});
		});

		const projectDialog = document.querySelector("#project-dialog");
		document.querySelectorAll(".project").forEach((project) => {
			const openProject = () => {
				projectDialog.querySelector(".project-dialog-kicker").textContent = project.querySelector(".project-top span").textContent;
				projectDialog.querySelector("#project-dialog-title").textContent = project.querySelector("h3").textContent;
				projectDialog.querySelector(".project-dialog-description").textContent = project.querySelector("p").textContent;
				projectDialog.querySelector(".project-dialog-tag").textContent = project.querySelector(".project-tag").textContent;
				projectDialog.showModal();
			};

			project.addEventListener("click", openProject);
			project.addEventListener("keydown", (event) => {
				if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					openProject();
				}
			});
		});

		document.querySelector(".project-dialog-close").addEventListener("click", () => projectDialog.close());
		projectDialog.addEventListener("click", (event) => {
			if (event.target === projectDialog) projectDialog.close();
		});

		function showToast(message) {
			toast.textContent = message;
			toast.classList.add("show");
			clearTimeout(toastTimer);
			toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
		}

		document.querySelector(".copy-btn").addEventListener("click", async (event) => {
			try {
				await navigator.clipboard.writeText(event.currentTarget.dataset.copy);
				showToast("Email berhasil disalin.");
			} catch {
				showToast("Email: natasyaaulia@gmail.com");
			}
		});

		document.querySelector("#photo-input").addEventListener("change", (event) => {
			const [file] = event.target.files;
			if (!file) return;
			const reader = new FileReader();
			reader.addEventListener("load", () => {
				const image = document.createElement("img");
				image.src = reader.result;
				image.alt = "Foto profil Natasya Aulia";
				document.querySelector("#portrait").replaceChildren(image);
			});
			reader.readAsDataURL(file);
		});

		document.querySelector("#contact-form").addEventListener("submit", (event) => {
			event.preventDefault();
			const formData = new FormData(event.currentTarget);
			const name = formData.get("name").trim();
			const message = formData.get("message").trim();
			const subject = encodeURIComponent(`Pesan dari ${name}`);
			const body = encodeURIComponent(`Nama: ${name}\n\nPesan:\n${message}`);
			window.location.href = `mailto:natasyaaulia@gmail.com?subject=${subject}&body=${body}`;
		});
