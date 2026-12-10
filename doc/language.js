(() => {
	const key = "atmd-site-language";
	const valid = (value) => value === "ar" || value === "en";
	const queryLanguage = new URLSearchParams(window.location.search).get("lang");
	const storedLanguage = window.localStorage.getItem(key);
	const browserLanguages = navigator.languages?.length
		? navigator.languages
		: [navigator.language || ""];
	const browserLanguage = browserLanguages
		.map((language) => language.toLowerCase().split("-")[0])
		.find(valid);
	let language = valid(queryLanguage)
		? queryLanguage
		: valid(storedLanguage)
			? storedLanguage
			: browserLanguage || "en";

	const applyLanguage = () => {
		document.documentElement.lang = language;
		document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
		document.documentElement.dataset.language = language;
		document.querySelectorAll("[data-title-ar][data-title-en]").forEach((element) => {
			document.title = element.dataset[`title${language === "ar" ? "Ar" : "En"}`];
		});
		document.querySelectorAll("[data-description-ar][data-description-en]").forEach((element) => {
			element.content = element.dataset[`description${language === "ar" ? "Ar" : "En"}`];
		});
		const locale = document.querySelector('meta[property="og:locale"]');
		if (locale) locale.content = language === "ar" ? "ar_SA" : "en_US";
		const socialTitle = document.querySelector('meta[property="og:title"]');
		if (socialTitle) socialTitle.content = document.title;
		const toggle = document.querySelector("[data-language-toggle]");
		if (toggle) {
			toggle.textContent = language === "ar" ? "English" : "العربية";
			toggle.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
		}
	};

	document.querySelector("[data-language-toggle]")?.addEventListener("click", () => {
		language = language === "ar" ? "en" : "ar";
		window.localStorage.setItem(key, language);
		applyLanguage();
	});

	applyLanguage();
})();
