import { SITE_CONFIG } from '../data/promptTemplates';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>{SITE_CONFIG.footerOrg}</div>
      <div style={{ fontSize: '0.76rem', marginTop: 4, color: 'var(--text-faint)' }}>
        純前端靜態架構 · 所有評量設定僅保留於您的瀏覽器本機，不上傳任何個人資料
      </div>
    </footer>
  );
}
