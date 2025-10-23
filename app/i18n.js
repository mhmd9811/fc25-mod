const messages = {
  ar: {
    appName: 'متنبئ الدوري السعودي',
    tabs: { home: 'الرئيسية', leaderboard: 'المتصدرون', profile: 'الملف' },
    home: {
      nextMatches: 'المباريات القادمة',
      submit: 'إرسال التوقع',
      submitted: 'تم الإرسال',
      closeTime: 'يغلق قبل انطلاق المباراة بـ 15 دقيقة',
      draw: 'تعادل',
      kickoff: 'بداية المباراة',
      vs: 'ضد',
    },
    leaderboard: { title: 'المتصدرون', weeklyChampion: 'متنبئ الأسبوع', streak: 'سلسلة', pointsShort: 'نقاط' },
    profile: { title: 'الملف الشخصي', points: 'نقاطك', streak: 'سلسلة التوقعات', guest: 'زائر' },
    auth: { signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج' },
  },
  en: {
    appName: 'Saudi League Predictor',
    tabs: { home: 'Home', leaderboard: 'Leaderboard', profile: 'Profile' },
    home: {
      nextMatches: 'Upcoming Matches',
      submit: 'Submit Prediction',
      submitted: 'Submitted',
      closeTime: 'Closes 15 minutes before kickoff',
      draw: 'Draw',
      kickoff: 'Kickoff',
      vs: 'vs',
    },
    leaderboard: { title: 'Leaderboard', weeklyChampion: 'Predictor of the Week', streak: 'Streak', pointsShort: 'Pts' },
    profile: { title: 'Profile', points: 'Your Points', streak: 'Prediction Streak', guest: 'Guest' },
    auth: { signIn: 'Sign In', signOut: 'Sign Out' },
  },
};

export const i18n = {
  lang: 'ar',
  t(path) {
    const parts = path.split('.');
    let obj = messages[this.lang];
    for (const p of parts) obj = obj?.[p];
    return obj ?? path;
  },
  setLang(l) { this.lang = l; },
};

export function setLanguageFromStorage() {
  const stored = localStorage.getItem('lang') || window.APP_CONFIG?.defaultLanguage || 'ar';
  i18n.setLang(stored);
  document.documentElement.lang = stored;
  document.documentElement.dir = stored === 'ar' ? 'rtl' : 'ltr';
}
