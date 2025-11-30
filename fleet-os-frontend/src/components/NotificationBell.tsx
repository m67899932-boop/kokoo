export default function NotificationBell(){
  return (
    <button aria-label="notificações" className="relative">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C9.243 2 7 4.243 7 7v3.586l-1.707 1.707A1 1 0 0 0 6 14h12a1 1 0 0 0 .707-1.707L17 10.586V7c0-2.757-2.243-5-5-5z" stroke="#111" strokeWidth="1.2"/>
      </svg>
      <span className="absolute -top-1 -right-1 bg-brand text-white text-xs rounded-full px-1.5">3</span>
    </button>
  )
}
