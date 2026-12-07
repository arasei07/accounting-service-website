import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { content as c } from './content'
import './style.css'

const path = (value = '') => import.meta.env.BASE_URL + value
const current = document.body.dataset.page
const icons = {
 arrow:'M4 12h15m-6-6 6 6-6 6',
 clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
 docs:'M7 3h7l4 4v14H7zM14 3v5h4M10 12h5m-5 4h5',
 brief:'M4 8h16v11H4zM8 8V5h8v3m-12 4h16m-9 0v2h2v-2',
 person:'M9 16H6a3 3 0 0 0-3 3v1m18 0v-1a3 3 0 0 0-3-3h-3m1-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 chart:'M4 20V4m0 16h16M8 15l4-5 3 2 5-6',
 layers:'m3 8 9-5 9 5-9 5zm0 4 9 5 9-5M3 16l9 5 9-5',
 spark:'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z',
 ig:'M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zm13 4a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1-5h.01',
 check:'m5 12 4 4L19 6',
}
type IconName = keyof typeof icons
function Icon({name, size=24}:{name:IconName,size?:number}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>}
function Brand(){return <a className="brand" href={path()}><img width="40" height="40" alt="" src={path('mark.svg')}/><span>{c.brand}<small>{c.kana}</small></span></a>}
function CTA({children='お問い合わせ'}:{children?:ReactNode}){return <a className="button" href={path('contact/')}>{children}<Icon name="arrow" size={18}/></a>}
function Social(){return c.instagram ? <a className="social" href={c.instagram} aria-label="Instagram"><Icon name="ig"/></a> : <span className="social unavailable" role="img" aria-label="Instagram 準備中"><Icon name="ig"/></span>}
function Header(){
 const [open,setOpen]=useState(false)
 const toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  if(!open)return
  const key=(event:KeyboardEvent)=>{if(event.key==='Escape'){setOpen(false);toggle.current?.focus()}}
  const screen=matchMedia('(min-width: 761px)')
  const resize=()=>{if(screen.matches)setOpen(false)}
  addEventListener('keydown',key);screen.addEventListener('change',resize)
  return()=>{removeEventListener('keydown',key);screen.removeEventListener('change',resize)}
 },[open])
 return <header className="header"><div className="wrap header-inner"><Brand/><button ref={toggle} className="toggle" aria-expanded={open} aria-controls="navigation" aria-label={open?'メニューを閉じる':'メニューを開く'} onClick={()=>setOpen(!open)}><span/><span/></button><nav id="navigation" className={open?'navigation open':'navigation'} aria-label="メインナビゲーション">{c.navigation.map(item=><a key={item.id} href={path(item.path)} aria-current={current===item.id?'page':undefined} className={item.id==='contact'?'button':''} onClick={()=>setOpen(false)}>{item.label}</a>)}<Social/></nav></div></header>
}
function Heading({label,children}:{label:string,children:ReactNode}){return <div className="heading"><p lang="en">{label}</p><h2>{children}</h2></div>}
function PageTitle({label,title}:{label:string,title:string}){return <div className="page-title"><div className="wrap"><p lang="en">{label}</p><h1>{title}</h1></div></div>}
function Photo({picture,eager=false}:{picture:{file:string,alt:string},eager?:boolean}){return <img width="1536" height="1024" src={path('images/'+picture.file)} alt={picture.alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'} decoding={eager?'auto':'async'}/>}
function Home(){
 const concernIcons:IconName[]=['clock','docs','brief','person','chart','layers']
 return <>
  <section className="hero"><div className="wrap hero-grid">
   <div className="hero-text"><p className="hero-label">個人事業主・小規模企業向け</p><h1>{c.home.hero.map(line=><span key={line}>{line}</span>)}</h1><p className="hero-intro">{c.home.intro}</p><CTA>お問い合わせ</CTA></div>
   <figure className="hero-photo"><Photo picture={c.home.photo} eager/></figure>
  </div></section>
  <section className="wrap section concerns" data-reveal><Heading label="PROBLEMS">こんなお悩みはありませんか？</Heading><ul>{c.home.concerns.map((item,index)=><li key={item}><Icon name={concernIcons[index]}/><span>{item}</span></li>)}</ul></section>
  <section className="tint"><div className="wrap section split" data-reveal><div><Heading label="SERVICES">経理業務のサポート</Heading><p>{c.home.sub}</p></div><dl className="services">{c.home.services.map(([title,body])=><div key={title}><dt><Icon name="check" size={18}/>{title}</dt><dd>{body}</dd></div>)}</dl></div></section>
  <section className="wrap section split" data-reveal><Heading label="WHY AILE">選ばれる理由</Heading><ol className="reason-list">{c.home.reasons.map(([title,body],index)=><li key={title}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
  <section className="navy"><div className="wrap section split roles" data-reveal><div><Heading label="AI &amp; PEOPLE">AIと人による経理サポート</Heading><p>定型作業と確認を分担し、事業に向き合う時間づくりを支えます。</p></div><div className="role-pair">{c.home.roles.map(([title,body],index)=><div key={title}><Icon name={index?'person':'spark'}/><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
  <section className="wrap section" data-reveal><Heading label="FLOW">ご利用の流れ</Heading><ol className="flow">{c.home.flow.map((item,index)=><li key={item}><span>STEP {String(index+1).padStart(2,'0')}</span><b>{item}</b></li>)}</ol></section>
  <section className="tint"><div className="wrap section split" data-reveal><Heading label="FAQ">よくあるご質問</Heading><div className="faq">{c.home.faq.map(([q,a])=><details key={q}><summary><span>Q.</span>{q}<i aria-hidden="true"/></summary><p>{a}</p></details>)}</div></div></section>
  <section className="cta-strip"><div className="wrap"><h2>{c.home.cta}</h2><CTA/></div></section>
 </>
}
function About(){return <>
 <PageTitle label="ABOUT US" title={c.about.title}/>
 <section className="wrap section about-intro" data-reveal><div><Heading label="OUR PURPOSE">{c.about.motto}</Heading><p>{c.about.mission}</p></div><Photo picture={c.about.photo}/></section>
 <section className="tint"><div className="wrap section split" data-reveal><Heading label="OUR APPROACH">AI活用への考え方</Heading><p>{c.about.ai}</p></div></section>
 <section className="wrap section split" data-reveal><Heading label="MESSAGE">代表者メッセージ</Heading><p className="placeholder">{c.about.representative}</p></section>
 <section className="tint"><div className="wrap section split" data-reveal><Heading label="PROFILE">事業概要</Heading><table className="profile" aria-label="事業概要"><tbody>{c.about.overview.map(([key,value])=><tr key={key}><th scope="row">{key}</th><td>{value||(key==='お問い合わせ方法'?c.contactDestination:'')||'正式情報掲載予定'}</td></tr>)}</tbody></table></div></section>
 <section className="wrap section split" data-reveal><Heading label="INFORMATION MANAGEMENT">情報管理への取り組み</Heading><p>{c.about.security}</p></section>
 <section className="cta-strip"><div className="wrap"><h2>{c.home.cta}</h2><CTA/></div></section>
 </>}
type Field = 'name'|'email'|'message'|'agree'
type Errors = Partial<Record<Field,string>>
function Contact(){
 const [errors,setErrors]=useState<Errors>({})
 const [done,setDone]=useState(false)
 const error = (key:Field) => errors[key] ? <p className="field-error" id={key+'-error'}>{errors[key]}</p> : null
 const attrs=(key:Field)=>({id:key,name:key,required:true,'aria-invalid':Boolean(errors[key]),'aria-describedby':errors[key]?key+'-error':undefined})
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault()
  const form=event.currentTarget
  const data=new FormData(form)
  const values=(key:string)=>String(data.get(key)??'').trim()
  const next:Errors={}
  if(!values('name'))next.name='お名前を入力してください。'
  if(!values('email'))next.email='メールアドレスを入力してください。'
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values('email')))next.email='メールアドレスの形式を確認してください。'
  if(!values('message'))next.message='お問い合わせ内容を入力してください。'
  if(!data.has('agree'))next.agree='個人情報の取り扱いをご確認のうえ、同意してください。'
  setErrors(next)
  const first=Object.keys(next)[0]
  setDone(!first)
  if(first)requestAnimationFrame(()=>form.querySelector<HTMLElement>('#'+first)?.focus())
 }
 return <>
  <PageTitle label="CONTACT" title={c.contact.title}/>
  <section className="wrap section contact-layout"><div className="contact-intro"><Heading label="CONTACT FORM">お問い合わせフォーム</Heading><p>{c.contact.intro}</p><p className="contact-notice">{c.contact.demo}。実際の個人情報の入力はお控えください。</p></div>
   <form id="form" className="form" noValidate onSubmit={submit} onChange={()=>{if(done)setDone(false)}}>
    <div className="field"><label htmlFor="name">お名前 <span>必須</span></label><input {...attrs('name')} autoComplete="off" maxLength={100}/>{error('name')}</div>
    <div className="field"><label htmlFor="company">会社名・屋号</label><input id="company" name="company" autoComplete="off" maxLength={150}/></div>
    <div className="field"><label htmlFor="email">メールアドレス <span>必須</span></label><input {...attrs('email')} type="email" autoComplete="off" maxLength={254}/>{error('email')}</div>
    <div className="field"><label htmlFor="phone">電話番号（任意）</label><input id="phone" name="phone" type="tel" autoComplete="off" maxLength={30}/></div>
    <div className="field"><label htmlFor="topic">お問い合わせ種別</label><select id="topic" name="topic" defaultValue=""><option value="">選択してください</option>{c.contact.topics.map(item=><option key={item}>{item}</option>)}</select></div>
    <div className="field"><label htmlFor="message">お問い合わせ内容 <span>必須</span></label><textarea {...attrs('message')} rows={5} maxLength={2000}/>{error('message')}</div>
    <div className="form-privacy"><p>{c.contact.privacy}</p><label><input {...attrs('agree')} type="checkbox"/>個人情報の取り扱いに同意する</label>{error('agree')}</div>
    <button className="button" type="submit">送信する（デモ）<Icon name="arrow" size={18}/></button>
    <div role="status" aria-live="polite">{done&&<p className="form-status">{c.contact.demo}。</p>}</div>
   </form>
   <aside className="contact-social"><Social/><div><h2>Instagram</h2><p>{c.contact.social}</p>{!c.instagram&&<small>公式アカウント掲載予定</small>}<a href="#form">お問い合わせフォームへ</a></div></aside>
  </section>
 </>
}
function Footer(){return <footer className="footer"><div className="wrap footer-inner"><Brand/><nav aria-label="フッターナビゲーション">{c.navigation.map(item=><a key={item.id} href={path(item.path)}>{item.label}</a>)}</nav><p>{c.demo}</p><small>© {c.brand}</small></div></footer>}
function App(){
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const observer=new IntersectionObserver(entries=>{entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.remove('pending');observer.unobserve(target)}})},{rootMargin:'35px'})
  document.querySelectorAll('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)el.classList.add('pending');observer.observe(el)})
  return()=>observer.disconnect()
 },[])
 return <><a className="skip" href="#main">本文へ移動</a><Header/><main id="main">{current==='about'?<About/>:current==='contact'?<Contact/>:<Home/>}</main><Footer/></>
}
createRoot(document.getElementById('root')!).render(<App/>)
