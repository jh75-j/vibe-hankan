import { createClient } from '@supabase/supabase-js'

// Supabase 연결. 주소와 공개용 키는 .env 에서 읽는다. (.env 는 저장소에 올리지 않는다)
const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 값이 없으면 null 로 둔다. 여기서 오류를 내면 상품과 상관없는 화면까지 하얗게 멈추기 때문이다.
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null
