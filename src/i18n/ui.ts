import type { Locale } from "./utils";

export type UiTranslations = {
	hero: {
		line1: string;
		line2: string;
		availabilityLabel: string;
		availabilityMessage: string;
		villaLabel: string;
	};
	/** `text` marks italic accent words with *asterisks*. */
	intro: {
		text: string;
		images: { alt: string }[];
		prevLabel: string;
		nextLabel: string;
	};
	activity: {
		headingLine1: string;
		headingLine2: string;
		bookingLabel: string;
		items: { name: string; description: string; waMessage: string }[];
	};
	facilities: {
		headline: string;
		subtitle: string;
		items: { name: string; description: string }[];
	};
	stay: {
		headline: string;
		items: {
			name: string;
			description: string;
			linkLabel: string;
			imageAlt: string;
		}[];
	};
	location: {
		line1: string;
		line2: string;
		routes: { from: string; time: string }[];
		mapAlt: string;
		mapPeakLabel: string;
	};
	cta: { headline: string; buttonLabel: string };
	navbar: { bookNow: string };
	footer: {
		contactLabel: string;
		followLabel: string;
		privacyPolicy: string;
		credit: string;
		stayLabel: string;
		galleryLabel: string;
	};
	villa: {
		index: {
			title: string;
			label: string;
			subtitle: string;
			from: string;
			night: string;
			viewDetail: string;
			ctaHeadline: string;
			ctaButton: string;
			ctaMessage: string;
		};
		detail: {
			breadcrumbHome: string;
			breadcrumbVilla: string;
			capacity: string;
			capacityValue: string;
			bedrooms: string;
			bathrooms: string;
			amenities: string;
			pricePerNight: string;
			bookingButton: string;
			ctaHeadline: string;
			ctaButton: string;
			whatsappMessage: string;
		};
	};
	camping: {
		index: {
			title: string;
			label: string;
			subtitle: string;
			introText: string;
			perfectFor: string;
			exploreLabel: string;
			exploreAreaLabel: string;
			spotsValue: string;
			areasLabel: string;
			areaLinkLabel: string;
			areasPrevLabel: string;
			areasNextLabel: string;
			ctaHeadline: string;
			ctaButton: string;
			ctaMessage: string;
		};
		detail: {
			breadcrumbHome: string;
			breadcrumbCamping: string;
			areasLabel: string;
			spots: string;
			areasCount: string;
			category: string;
			amenities: string;
			perfectFor: string;
			bookingButton: string;
			ctaHeadline: string;
			ctaButton: string;
			whatsappMessage: string;
		};
	};
	gallery: {
		title: string;
		momentsHeading: string;
		campingHeading: string;
		followLineBefore: string;
		followHandle: string;
		followLineAfter: string;
		followInstagramAria: string;
		ctaHeadline: string;
		ctaReserveLabel: string;
		reserveWhatsappMessage: string;
		guestVideosHeading: string;
		guestVideoIframeTitle: string;
	};
	contact: {
		title: string;
		headline: string;
		subheadline: string;
		addressLabel: string;
		emailLabel: string;
		whatsappLabel: string;
		socialLabel: string;
		directionsTitle: string;
		fromJakarta: string;
		fromBogor: string;
		mapTitle: string;
	};
	blog: {
		index: {
			title: string;
			label: string;
			subtitle: string;
			filterAll: string;
			filterCampingTips: string;
			filterWisata: string;
			filterResort: string;
			filterNature: string;
			readTime: string;
			noImage: string;
			filterToolbarAria: string;
			noPostsForFilter: string;
		};
		post: {
			breadcrumbAria: string;
			breadcrumbBlog: string;
			stayEyebrow: string;
			stayHeadline: string;
			stayLink: string;
			morePosts: string;
		};
	};
	/** Booking card on villa + camping detail pages (builds a WhatsApp message). */
	booking: {
		checkIn: string;
		date: string;
		nights: string;
		guests: string;
		area: string;
		areaAny: string;
		chooseDate: string;
		notSelected: string;
		nightsValue: string;
		guestsValue: string;
		estimate: string;
		note: string;
		prevMonth: string;
		nextMonth: string;
		decrease: string;
		increase: string;
		villaMessage: string;
		campingMessage: string;
	};
	lightbox: {
		dialogLabel: string;
		openPhoto: string;
		prev: string;
		next: string;
		close: string;
	};
};

const id: UiTranslations = {
	hero: {
		line1: "Tinggalkan kota",
		line2: "Bangun di tengah kabut",
		availabilityLabel: "Cek ketersediaan",
		availabilityMessage:
			"Halo Kasumi Resort, saya ingin cek ketersediaan villa / camping.",
		villaLabel: "Lihat villa",
	},

	intro: {
		text: "*Villa* di tengah hutan, *camping ground* dengan pemandangan pegunungan Sukabumi.",
		prevLabel: "Foto sebelumnya",
		nextLabel: "Foto berikutnya",
		images: [
			{ alt: "Tenda-tenda di camping ground berumput dengan latar hutan" },
			{ alt: "Deretan villa A-frame di antara pohon tinggi" },
			{ alt: "Tenda dan campervan di area camping saat malam" },
		],
	},

	activity: {
		headingLine1: "Aktivitas seru",
		headingLine2: "untuk kamu dan keluarga",
		bookingLabel: "booking",
		items: [
			{
				name: "ATV",
				description:
					"Jelajahi trek hutan dengan ATV, pengalaman memacu adrenalin di tengah alam Halimun Salak.",
				waMessage: "Halo, saya tertarik dengan aktivitas ATV di Kasumi Resort.",
			},
			{
				name: "Api Unggun",
				description:
					"Malam yang hangat bersama keluarga dan teman dengan api unggun di bawah langit berbintang.",
				waMessage:
					"Halo, saya tertarik dengan aktivitas Api Unggun di Kasumi Resort.",
			},
			{
				name: "Trekking",
				description:
					"Telusuri jalur trekking di kawasan Taman Nasional Gunung Halimun Salak.",
				waMessage:
					"Halo, saya tertarik dengan aktivitas Trekking di Kasumi Resort.",
			},
		],
	},

	facilities: {
		headline: "Alam di Luar. Nyaman di Dalam.",
		subtitle:
			"Dikelilingi hutan dan udara pegunungan yang segar bukan berarti kamu harus meninggalkan kenyamanan. Kasumi Resort menyediakan kamar mandi bersih, listrik yang andal, dan akses Wi-Fi.",
		items: [
			{
				name: "Kamar Mandi Bersih & Air Panas",
				description:
					"Kamar mandi bersih dengan air panas tersedia di setiap vila dan area camping.",
			},
			{
				name: "Listrik 24 Jam",
				description:
					"Listrik stabil 24 jam untuk kenyamanan Anda selama menginap.",
			},
			{
				name: "Akses Wi-Fi",
				description:
					"Akses Wi-Fi tersedia untuk tetap terhubung meskipun di tengah hutan.",
			},
		],
	},

	stay: {
		headline: "Dua cara bermalam di Kasumi",
		items: [
			{
				name: "Villa di tengah hutan",
				description:
					"Studio untuk berdua hingga villa dua lantai untuk 8 orang. Dapur dan kamar mandi pribadi di setiap unit.",
				linkLabel: "Lihat semua villa",
				imageAlt: "Villa Oka, villa kayu di antara pepohonan",
			},
			{
				name: "Camping ground",
				description:
					"Riverside, Campervan Land, Deck, Valley, dan Sengon. Akses toilet dan listrik di setiap kategori.",
				linkLabel: "Pilih area camping",
				imageAlt: "Tenda di camping ground berumput dengan latar gunung",
			},
		],
	},

	location: {
		line1: "Dekat dari kota",
		line2: "Jauh dari kebisingan",
		routes: [
			{ from: "Dari Jakarta", time: "±2 jam" },
			{ from: "Dari Bogor", time: "±1,5 jam" },
		],
		mapAlt:
			"Peta kontur kawasan Kasumi Resort di lereng Gunung Salak, Cidahu, Sukabumi",
		mapPeakLabel: "Gn. Salak",
	},

	cta: {
		headline: "Siap Meninggalkan Kota?",
		buttonLabel: "Booking",
	},

	navbar: {
		bookNow: "Pesan Sekarang",
	},

	footer: {
		contactLabel: "kontak",
		followLabel: "ikuti",
		privacyPolicy: "kebijakan privasi",
		credit: "kredit",
		stayLabel: "menginap",
		galleryLabel: "Galeri",
	},

	villa: {
		index: {
			title: "Villa Kami",
			label: "Akomodasi",
			subtitle:
				"10 villa di tengah hutan, masing-masing dengan pemandangan dan pengalaman unik.",
			from: "Mulai Rp",
			night: "/malam",
			viewDetail: "Lihat Detail",
			ctaHeadline: "Belum yakin villa mana yang pas?",
			ctaButton: "Minta rekomendasi via WhatsApp",
			ctaMessage: "Halo Kasumi Resort, saya butuh rekomendasi villa.",
		},
		detail: {
			breadcrumbHome: "Beranda",
			breadcrumbVilla: "Villa",
			capacity: "Kapasitas",
			capacityValue: "hingga {count} orang",
			bedrooms: "Kamar Tidur",
			bathrooms: "Kamar Mandi",
			amenities: "Fasilitas",
			pricePerNight: "Harga per malam",
			bookingButton: "Booking via WhatsApp",
			ctaHeadline: "Bayangkan akhir pekan di sini",
			ctaButton: "Reserve now",
			whatsappMessage:
				"Halo, saya tertarik untuk booking {villaName}. Bisa info ketersediaan dan harganya?",
		},
	},

	camping: {
		index: {
			title: "Camping di Kasumi",
			label: "Camping Ground",
			subtitle:
				"79 spot camping dalam 5 kategori: Riverside, Campervan Land, Deck, Valley, dan Sengon.",
			introText:
				"Apakah kamu lebih suka berkemah di bawah hutan atau bangun dengan pemandangan pegunungan yang luas.",

			perfectFor: "Cocok Untuk",
			exploreLabel: "Lihat Detail Kategori",
			exploreAreaLabel: "Lihat Detail Area",
			spotsValue: "{count} spot",
			areasLabel: "Area di kategori ini",
			areaLinkLabel: "Lihat area",
			areasPrevLabel: "Area sebelumnya",
			areasNextLabel: "Area berikutnya",
			ctaHeadline: "Bayangkan malam api unggun di sini",
			ctaButton: "Booking camping",
			ctaMessage: "Halo Kasumi Resort, saya ingin booking camping.",
		},
		detail: {
			breadcrumbHome: "Beranda",
			breadcrumbCamping: "Camping",
			areasLabel: "Area di kategori ini",
			spots: "Spot di zona ini",
			areasCount: "Area",
			category: "Kategori",
			amenities: "Fasilitas",
			perfectFor: "Cocok Untuk",
			bookingButton: "Booking via WhatsApp",
			ctaHeadline: "Bayangkan malam api unggun di sini",
			ctaButton: "Pesan sekarang",
			whatsappMessage:
				"Halo, saya tertarik untuk booking camping {campingName}. Bisa info ketersediaan dan harganya?",
		},
	},

	gallery: {
		title: "Galeri",
		momentsHeading: "Momen di Kasumi Resort",
		campingHeading: "Camping & Komunitas",
		followLineBefore: "Ikuti dan tag kami ",
		followHandle: "@kasumi_resort",
		followLineAfter: " untuk bisa tampil di galeri kami!",
		followInstagramAria: "Buka Instagram Kasumi Resort",
		ctaHeadline: "Siap Menciptakan Momenmu Sendiri?",
		ctaReserveLabel: "Pesan sekarang",
		reserveWhatsappMessage:
			"Halo, saya ingin tahu lebih lanjut tentang menginap di Kasumi Resort.",
		guestVideosHeading: "Video Tamu Kami",
		guestVideoIframeTitle: "Video YouTube tamu Kasumi Resort",
	},

	contact: {
		title: "Kontak",
		headline: "Mari Rencanakan Penginapan Anda",
		subheadline:
			"Punya pertanyaan tentang villa, area camping, atau ketersediaan? Kami siap membantu!",
		addressLabel: "Alamat",
		emailLabel: "Email",
		whatsappLabel: "WhatsApp",
		socialLabel: "Sosial Media",
		directionsTitle: "Cara ke Kasumi",
		fromJakarta: "Dari Jakarta: ~2 jam via Tol Jagorawi → Bogor → Cidahu",
		fromBogor: "Dari Bogor: ~1.5 jam via Jl. Raya Sukabumi → Cidahu",
		mapTitle: "Lokasi Kasumi Resort",
	},

	blog: {
		index: {
			title: "Blog Kasumi",
			label: "Cerita & tips",
			subtitle:
				"Cerita perjalanan, ide wisata sekitar Cidahu, dan tips menikmati alam.",
			filterAll: "Semua",
			filterCampingTips: "Tips Berkemah",
			filterWisata: "Wisata Sukabumi",
			filterResort: "Update Resort",
			filterNature: "Nature Info",
			readTime: "{n} menit baca",
			noImage: "Tanpa gambar",
			filterToolbarAria: "Saring artikel berdasarkan topik",
			noPostsForFilter: "Belum ada artikel untuk topik ini.",
		},
		post: {
			breadcrumbAria: "Jejak navigasi artikel",
			breadcrumbBlog: "Blog",
			stayEyebrow: "Menginap di dekatnya",
			stayHeadline: "Jadikan Kasumi titik awal petualanganmu",
			stayLink: "Lihat villa",
			morePosts: "Artikel lainnya",
		},
	},

	booking: {
		checkIn: "Check-in",
		date: "Tanggal",
		nights: "Malam",
		guests: "Jumlah tamu",
		area: "Area",
		areaAny: "Bebas (rekomendasikan)",
		chooseDate: "Pilih tanggal",
		notSelected: "(belum dipilih)",
		nightsValue: "{n} malam",
		guestsValue: "{n} orang",
		estimate: "{price} × {n} malam",
		note: "Harga dan ketersediaan dikonfirmasi oleh tim kami.",
		prevMonth: "Bulan sebelumnya",
		nextMonth: "Bulan berikutnya",
		decrease: "Kurangi",
		increase: "Tambah",
		villaMessage:
			"Halo Kasumi Resort, saya ingin booking {name}.\nCheck-in: {date}\nDurasi: {nights} malam\nJumlah tamu: {guests} orang\nApakah tersedia?",
		campingMessage:
			"Halo Kasumi Resort, saya tertarik untuk booking camping {name}.\nArea: {area}\nTanggal: {date}\nDurasi: {nights} malam\nJumlah tamu: {guests} orang\nBisa info ketersediaan dan harganya?",
	},

	lightbox: {
		dialogLabel: "Galeri foto",
		openPhoto: "Buka foto {n} dari {total}",
		prev: "Foto sebelumnya",
		next: "Foto berikutnya",
		close: "Tutup galeri",
	},
};

const en: UiTranslations = {
	hero: {
		line1: "Leave the city",
		line2: "Wake up in the mist",
		availabilityLabel: "Check availability",
		availabilityMessage:
			"Hello Kasumi Resort, I would like to check villa / camping availability.",
		villaLabel: "View villas",
	},

	intro: {
		text: "*Villas* in the heart of the forest, a *camping ground* with mountain views of Sukabumi.",
		prevLabel: "Previous photo",
		nextLabel: "Next photo",
		images: [
			{ alt: "Tents on a grassy camping ground at the forest edge" },
			{ alt: "A row of A-frame villas among tall trees" },
			{ alt: "A tent and campervan at the camping area at night" },
		],
	},

	activity: {
		headingLine1: "Exciting activities",
		headingLine2: "for you and family",
		bookingLabel: "book now",
		items: [
			{
				name: "ATV",
				description:
					"Explore forest trails on an ATV, an adrenaline-pumping adventure in the heart of Halimun Salak.",
				waMessage:
					"Hello, I am interested in the ATV activity at Kasumi Resort.",
			},
			{
				name: "Campfire",
				description:
					"A warm evening with family and friends around a campfire under a sky full of stars.",
				waMessage:
					"Hello, I am interested in the Campfire activity at Kasumi Resort.",
			},
			{
				name: "Trekking",
				description:
					"Explore trekking trails within Gunung Halimun Salak National Park.",
				waMessage:
					"Hello, I am interested in the Trekking activity at Kasumi Resort.",
			},
		],
	},

	facilities: {
		headline: "Nature Outside. Comfort Inside.",
		subtitle:
			"Just because you're surrounded by forest and fresh mountain air doesn't mean you leave comfort behind. Kasumi Resort offers clean bathrooms, reliable electricity, and Wi-Fi access.",
		items: [
			{
				name: "Clean Bathrooms & Hot Water",
				description:
					"Clean bathrooms with hot water available in every villa and camping area.",
			},
			{
				name: "Reliable Electricity 24hr",
				description:
					"Stable 24-hour electricity for your comfort throughout your stay.",
			},
			{
				name: "Wi-Fi Access",
				description:
					"Wi-Fi access available to stay connected even in the middle of the forest.",
			},
		],
	},

	stay: {
		headline: "Two ways to stay at Kasumi",
		items: [
			{
				name: "Villas in the forest",
				description:
					"From studios for two to two-level villas for 8 guests. Every unit has its own kitchen and private bathroom.",
				linkLabel: "View all villas",
				imageAlt: "Villa Oka, a wooden villa among the trees",
			},
			{
				name: "Camping ground",
				description:
					"Riverside, Campervan Land, Deck, Valley, and Sengon. Bathroom access and electricity in every category.",
				linkLabel: "Choose a camping area",
				imageAlt: "Tents on a grassy camping ground with mountains behind",
			},
		],
	},

	location: {
		line1: "Close to the city",
		line2: "Far from noise",
		routes: [
			{ from: "From Jakarta", time: "±2 hrs" },
			{ from: "From Bogor", time: "±1.5 hrs" },
		],
		mapAlt:
			"Contour map of the Kasumi Resort area on the slopes of Mount Salak, Cidahu, Sukabumi",
		mapPeakLabel: "Mt. Salak",
	},

	cta: {
		headline: "Ready To Leave The City Behind?",
		buttonLabel: "Book Now",
	},

	navbar: {
		bookNow: "Book Now",
	},

	footer: {
		contactLabel: "contact",
		followLabel: "follow",
		privacyPolicy: "privacy policy",
		credit: "credit",
		stayLabel: "stay",
		galleryLabel: "Gallery",
	},

	villa: {
		index: {
			title: "Our Villas",
			label: "Accommodation",
			subtitle:
				"10 villas in the heart of the forest, each with a unique view and experience.",
			from: "Starts from Rp",
			night: "/night",
			viewDetail: "View Details",
			ctaHeadline: "Not sure which villa fits?",
			ctaButton: "Ask for a recommendation on WhatsApp",
			ctaMessage: "Hello Kasumi Resort, I would like a villa recommendation.",
		},
		detail: {
			breadcrumbHome: "Home",
			breadcrumbVilla: "Villa",
			capacity: "Capacity",
			capacityValue: "up to {count} people",
			bedrooms: "Bedrooms",
			bathrooms: "Bathrooms",
			amenities: "Amenities",
			pricePerNight: "Price per night",
			bookingButton: "Book via WhatsApp",
			ctaHeadline: "Imagine You're next weekend here",
			ctaButton: "Reserve now",
			whatsappMessage:
				"Hello, I am interested in booking {villaName}. Can I get availability and pricing details?",
		},
	},

	camping: {
		index: {
			title: "Camping at Kasumi",
			label: "Camping Ground",
			subtitle:
				"79 camping pitches across 5 categories: Riverside, Campervan Land, Deck, Valley, and Sengon.",
			introText:
				"Whether you prefer camping beneath tall forest or waking up to wide mountain views.",
			perfectFor: "Perfect For",
			exploreLabel: "View category details",
			exploreAreaLabel: "View area details",
			spotsValue: "{count} pitches",
			areasLabel: "Areas in this category",
			areaLinkLabel: "View area",
			areasPrevLabel: "Previous area",
			areasNextLabel: "Next area",
			ctaHeadline: "Imagine a campfire night here",
			ctaButton: "Book camping",
			ctaMessage: "Hello Kasumi Resort, I would like to book camping.",
		},
		detail: {
			breadcrumbHome: "Home",
			breadcrumbCamping: "Camping",
			areasLabel: "Areas in this category",
			spots: "Pitches in this zone",
			areasCount: "Areas",
			category: "Category",
			amenities: "Amenities",
			perfectFor: "Perfect For",
			bookingButton: "Book via WhatsApp",
			ctaHeadline: "Imagine a campfire night here",
			ctaButton: "Reserve now",
			whatsappMessage:
				"Hello, I am interested in booking camping at {campingName}. Can I get availability and pricing details?",
		},
	},

	gallery: {
		title: "Gallery",
		momentsHeading: "Moments at Kasumi Resort",
		campingHeading: "Camping & Community",
		followLineBefore: "Follow and tag us ",
		followHandle: "@kasumi_resort",
		followLineAfter: " to be featured!",
		followInstagramAria: "Open Kasumi Resort on Instagram",
		ctaHeadline: "Ready to Create Your Own Moments?",
		ctaReserveLabel: "Reserve today",
		reserveWhatsappMessage:
			"Hello, I'd like to know more about staying at Kasumi Resort.",
		guestVideosHeading: "Our guests' videos",
		guestVideoIframeTitle: "Kasumi Resort guest YouTube video",
	},

	contact: {
		title: "Contact",
		headline: "Let's Plan Your Stay",
		subheadline:
			"Have questions about villa, camping area, or availability? We're here to help!",
		addressLabel: "Address",
		emailLabel: "Email",
		whatsappLabel: "WhatsApp",
		socialLabel: "Social",
		directionsTitle: "How to Get Here",
		fromJakarta: "From Jakarta: ~2 hours via Jagorawi Toll → Bogor → Cidahu",
		fromBogor: "From Bogor: ~1.5 hours via Sukabumi Road → Cidahu",
		mapTitle: "Kasumi Resort Location",
	},

	blog: {
		index: {
			title: "Kasumi Blog",
			label: "Stories & tips",
			subtitle:
				"Trip ideas around Cidahu, Sukabumi highlights, and tips for enjoying nature.",
			filterAll: "All",
			filterCampingTips: "Camping tips",
			filterWisata: "Sukabumi travel",
			filterResort: "Resort updates",
			filterNature: "Nature info",
			readTime: "{n} min read",
			noImage: "No image",
			filterToolbarAria: "Filter posts by topic",
			noPostsForFilter: "No posts for this topic yet.",
		},
		post: {
			breadcrumbAria: "Article breadcrumbs",
			breadcrumbBlog: "Blog",
			stayEyebrow: "Stay nearby",
			stayHeadline: "Make Kasumi the base for your adventure",
			stayLink: "View villas",
			morePosts: "More articles",
		},
	},

	booking: {
		checkIn: "Check-in",
		date: "Date",
		nights: "Nights",
		guests: "Guests",
		area: "Area",
		areaAny: "Any (recommend one)",
		chooseDate: "Choose a date",
		notSelected: "(not chosen yet)",
		nightsValue: "{n} nights",
		guestsValue: "{n} guests",
		estimate: "{price} × {n} nights",
		note: "Rates and availability are confirmed by our team.",
		prevMonth: "Previous month",
		nextMonth: "Next month",
		decrease: "Decrease",
		increase: "Increase",
		villaMessage:
			"Hello Kasumi Resort, I would like to book {name}.\nCheck-in: {date}\nLength of stay: {nights} nights\nGuests: {guests}\nIs it available?",
		campingMessage:
			"Hello Kasumi Resort, I am interested in booking camping at {name}.\nArea: {area}\nDate: {date}\nLength of stay: {nights} nights\nGuests: {guests}\nCould you share availability and rates?",
	},

	lightbox: {
		dialogLabel: "Photo gallery",
		openPhoto: "Open photo {n} of {total}",
		prev: "Previous photo",
		next: "Next photo",
		close: "Close gallery",
	},
};

const translations: Record<Locale, UiTranslations> = { id, en };

export function useTranslations(locale: Locale): UiTranslations {
	return translations[locale] ?? translations.id;
}
