import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "app": {
                "title": "Saigon Food Gems",
                "subtitle": "Discover the best local eats, hidden alleys, and sweet treats in Ho Chi Minh City.",
                "search_placeholder": "Search for cravings, addresses...",
                "surprise_me": "Surprise Me",
                "found_locations": "Found <1>{{count}}</1> locations",
                "no_locations_found": "No locations found matching your criteria.",
                "open_in_maps": "Open in Google Maps",
                "address": "Address",
                "price": "Price",
                "time": "Time",
                "review": "Review"
            },
            "filters": {
                "all": "All",
                "district": "District",
                "district_all": "All Districts",
                "category_all": "All"
            },
            "categories": {
                "Ăn Vặt": "Snacks",
                "Món Hàn": "Korean Food",
                "Món Nhật": "Japanese Food",
                "Cafe": "Cafe",
                "Món Việt": "Vietnamese Food",
                "Món Âu": "Western Food",
                "Chè": "Sweet Soup",
                "Bar": "Bar",
                "Bánh": "Cake/Pastry",
                "Lẩu": "Hotpot",
                "Nước": "Drinks",
                "Trà Sữa": "Milk Tea",
                "Nướng": "BBQ",
                "Ốc": "Snails/Seafood",
                "Món Hoa": "Chinese Food",
                "Món Thái": "Thai Food"
            }
        }
    },
    vi: {
        translation: {
            "app": {
                "title": "Saigon Food Gems",
                "subtitle": "Khám phá những quán ăn ngon, hẻm nhỏ và món ngọt tuyệt vời tại TP.HCM.",
                "search_placeholder": "Tìm kiếm món ăn, địa chỉ...",
                "surprise_me": "Gợi Ý Cho Tôi",
                "found_locations": "Tìm thấy <1>{{count}}</1> địa điểm",
                "no_locations_found": "Không tìm thấy địa điểm nào phù hợp.",
                "open_in_maps": "Mở trên Google Maps",
                "address": "Địa Chỉ",
                "price": "Giá",
                "time": "Giờ Mở Cửa",
                "review": "Đánh Giá"
            },
            "filters": {
                "all": "Tất cả",
                "district": "Quận",
                "district_all": "Tất cả Quận",
                "category_all": "Tất cả"
            },
            "categories": {
                "Ăn Vặt": "Ăn Vặt",
                "Món Hàn": "Món Hàn",
                "Món Nhật": "Món Nhật",
                "Cafe": "Cafe",
                "Món Việt": "Món Việt",
                "Món Âu": "Món Âu",
                "Chè": "Chè",
                "Bar": "Bar",
                "Bánh": "Bánh",
                "Lẩu": "Lẩu",
                "Nước": "Nước",
                "Trà Sữa": "Trà Sữa",
                "Nướng": "Nướng",
                "Ốc": "Ốc",
                "Món Hoa": "Món Hoa",
                "Món Thái": "Món Thái"
            }
        }
    },
    ja: {
        translation: {
            "app": {
                "title": "サイゴン・フード・ジェムズ",
                "subtitle": "ホーチミン市内の最高のローカルフード、隠れた路地裏、美味しいスイーツを発見しましょう。",
                "search_placeholder": "食べ物や住所を検索...",
                "surprise_me": "おまかせ",
                "found_locations": "<1>{{count}}</1> 件見つかりました",
                "no_locations_found": "条件に一致する場所が見つかりませんでした。",
                "open_in_maps": "Googleマップで開く",
                "address": "住所",
                "price": "価格",
                "time": "営業時間",
                "review": "レビュー"
            },
            "filters": {
                "all": "すべて",
                "district": "区 (Quận)",
                "district_all": "すべての区",
                "category_all": "すべて"
            },
            "categories": {
                "Ăn Vặt": "スナック",
                "Món Hàn": "韓国料理",
                "Món Nhật": "日本食",
                "Cafe": "カフェ",
                "Món Việt": "ベトナム料理",
                "Món Âu": "西洋料理",
                "Chè": "チェー (甘味)",
                "Bar": "バー",
                "Bánh": "ケーキ/パン",
                "Lẩu": "鍋料理",
                "Nước": "ドリンク",
                "Trà Sữa": "ミルクティー",
                "Nướng": "BBQ/焼き肉",
                "Ốc": "貝・シーフード",
                "Món Hoa": "中華料理",
                "Món Thái": "タイ料理"
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'vi', // Default to Vietnamese if detect fails
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
