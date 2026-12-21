import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: { campus: 'Campus', selectCampus: 'Select campus', signIn: 'Sign in', email: 'Email', password: 'Password', dashboard: 'Dashboard', signOut: 'Sign out', accessDenied: 'Access denied', returnDashboard: 'Return to dashboard' } },
  km: { translation: { campus: 'សាខា', selectCampus: 'ជ្រើសរើសសាខា', signIn: 'ចូលប្រើប្រាស់', email: 'អ៊ីមែល', password: 'ពាក្យសម្ងាត់', dashboard: 'ផ្ទាំងគ្រប់គ្រង', signOut: 'ចាកចេញ', accessDenied: 'មិនមានសិទ្ធិចូលប្រើ', returnDashboard: 'ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រង' } },
}

i18n.use(initReactI18next).init({ resources, lng: 'en', fallbackLng: 'en', interpolation: { escapeValue: false } })

export default i18n
