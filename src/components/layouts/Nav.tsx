export default function Nav() {
  return (
    <nav className="flex gap-4 text-sm">
      <a href="/pets" className="underline">
        동물목록
      </a>
      <a href="/apply/step-1" className="underline">
        신청하기
      </a>
      <a href="/application/lookup" className="underline">
        신청 조회
      </a>
      <a href="/admin" className="underline">
        관리자
      </a>
      <a href="/login" className="underline">
        Login
      </a>
      <a href="/locale/set?to=ko" className="underline">
        KO
      </a>
      <a href="/locale/set?to=en" className="underline">
        EN
      </a>
    </nav>
  )
}
