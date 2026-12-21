import { useTranslation } from 'react-i18next'
import { cn } from '../lib/utils'

export default function CampusSelector({ campuses = [], value, onChange, className }) {
  const { t } = useTranslation()
  return (
    <label className={cn(className)}>
      {t('campus')}
      <select aria-label={t('campus')} value={value || ''} onChange={(event) => onChange(event.target.value)}>
        <option value="">{t('selectCampus')}</option>
        {campuses.map((campus) => (
          <option key={campus.code || campus.id} value={campus.code || campus.id}>
            {campus.name || campus.code}
          </option>
        ))}
      </select>
    </label>
  )
}
