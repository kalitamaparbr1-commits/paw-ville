 "use client";

import * as React from "react";
import Image from "next/image";
import {
  PawPrint, LayoutDashboard, Users, CalendarDays, ClipboardList, Settings,
  LogOut, Plus, Search, Bell, ChevronRight, Dog, Cat, Stethoscope,
  Clock3, HeartPulse, Menu, X, Pencil, Trash2, Check, AlertCircle
} from "lucide-react";
import { PeekBlob } from "@/components/ui/peek-blob";

type Role = "Recepcionista" | "Veterinário" | "Administrador";
type Tutor = { id: string; name: string; phone: string; email: string; address: string };
type Pet = { id: string; name: string; species: string; breed: string; age: string; tutorId: string; notes: string };
type Appointment = { id: string; petId: string; tutorId: string; vet: string; date: string; time: string; reason: string; status: string };
type RecordItem = { id: string; petId: string; date: string; vet: string; diagnosis: string; treatment: string; notes: string };

const seedTutors: Tutor[] = [
  { id: "t1", name: "Mariana Costa", phone: "(48) 99912-3456", email: "mariana@email.com", address: "Centro" },
  { id: "t2", name: "Rafael Mendes", phone: "(48) 98876-5432", email: "rafael@email.com", address: "Vila Moema" },
  { id: "t3", name: "Camila Oliveira", phone: "(48) 99123-4567", email: "camila@email.com", address: "Oficinas" }
];
const seedPets: Pet[] = [
  { id: "p1", name: "Mel", species: "Cachorro", breed: "Golden Retriever", age: "3 anos", tutorId: "t1", notes: "Alergia sazonal" },
  { id: "p2", name: "Nino", species: "Gato", breed: "SRD", age: "2 anos", tutorId: "t2", notes: "Gosta de caixa de transporte" },
  { id: "p3", name: "Luna", species: "Cachorro", breed: "Shih-tzu", age: "5 anos", tutorId: "t3", notes: "" }
];
const today = new Date().toISOString().slice(0,10);
const seedAppointments: Appointment[] = [
  { id: "a1", petId: "p1", tutorId: "t1", vet: "Dra. Helena", date: today, time: "09:00", reason: "Consulta de rotina", status: "Confirmada" },
  { id: "a2", petId: "p2", tutorId: "t2", vet: "Dr. Lucas", date: today, time: "10:30", reason: "Retorno", status: "Aguardando" },
  { id: "a3", petId: "p3", tutorId: "t3", vet: "Dra. Helena", date: today, time: "14:00", reason: "Vacinação", status: "Confirmada" }
];

function uid() { return Math.random().toString(36).slice(2, 10); }
function read<T,>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}

export default function PawVille() {
  const [entered, setEntered] = React.useState(false);
  const [role, setRole] = React.useState<Role>("Administrador");
  const [userName, setUserName] = React.useState("Equipe Paw Ville");
  const [section, setSection] = React.useState("Visão geral");
  const [tutors, setTutors] = React.useState<Tutor[]>([]);
  const [pets, setPets] = React.useState<Pet[]>([]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [records, setRecords] = React.useState<RecordItem[]>([]);
  const [search, setSearch] = React.useState("");
  const [modal, setModal] = React.useState("");
  const [editing, setEditing] = React.useState<any>(null);
  const [mobileMenu, setMobileMenu] = React.useState(false);
  const [toast, setToast] = React.useState("");

  React.useEffect(() => {
    setTutors(read("pv_tutors", seedTutors));
    setPets(read("pv_pets", seedPets));
    setAppointments(read("pv_appointments", seedAppointments));
    setRecords(read("pv_records", []));
  }, []);
  React.useEffect(() => { if (tutors.length) localStorage.setItem("pv_tutors", JSON.stringify(tutors)); }, [tutors]);
  React.useEffect(() => { if (pets.length) localStorage.setItem("pv_pets", JSON.stringify(pets)); }, [pets]);
  React.useEffect(() => { if (appointments.length) localStorage.setItem("pv_appointments", JSON.stringify(appointments)); }, [appointments]);
  React.useEffect(() => { localStorage.setItem("pv_records", JSON.stringify(records)); }, [records]);

  function notify(message: string) { setToast(message); window.setTimeout(() => setToast(""), 2600); }
  function logout() { setEntered(false); setSection("Visão geral"); }
  const todayAppointments = appointments.filter(a => a.date === today);
  const nav = [
    { name: "Visão geral", icon: LayoutDashboard },
    { name: "Tutores e pets", icon: Users },
    { name: "Consultas", icon: CalendarDays },
    { name: "Prontuários", icon: ClipboardList }
  ];
  const visibleNav = role === "Veterinário" ? nav.filter(n => ["Visão geral","Consultas","Prontuários"].includes(n.name)) : nav;

  function openNew(type: string, item?: any) { setEditing(item || null); setModal(type); }
  function removeTutor(id: string) {
    if (pets.some(p => p.tutorId === id)) { notify("Este tutor possui animais cadastrados. Remova ou transfira os pets primeiro."); return; }
    setTutors(v => v.filter(x => x.id !== id)); notify("Tutor removido.");
  }
  function removePet(id: string) {
    setPets(v => v.filter(x => x.id !== id));
    setAppointments(v => v.filter(x => x.petId !== id));
    setRecords(v => v.filter(x => x.petId !== id));
    notify("Animal e dados vinculados removidos.");
  }

  return (
    <>
      {!entered ? (
        <main className="welcome">
          <div className="welcome-glow" />
          <div className="peek-stage"><PeekBlob style={{ width: "100%", height: "100%" }} /></div>
          <div className="welcome-content">
            <Image src="/paw-ville-logo-principal.png" alt="Paw Ville — Amor e cuidado em cada detalhe" width={620} height={620} priority className="hero-logo" />
            <p className="welcome-kicker">SISTEMA DE GESTÃO VETERINÁRIA</p>
            <h1>O cuidado dos seus pacientes,<br/><span>em um só lugar.</span></h1>
            <p className="welcome-copy">Organização leve para a equipe. Cuidado completo para cada pet.</p>
            <button className="primary-btn enter-btn" onClick={() => setEntered(true)}>Entrar no sistema <ChevronRight size={19}/></button>
            <span className="welcome-foot"><PawPrint size={14}/> Amor e cuidado em cada detalhe</span>
          </div>
        </main>
      ) : (
        <div className="app-shell">
          <header className="workspace-header">
            <div className="workspace-header-inner">
              <div className="workspace-brand">
                <Image src="/paw-ville-selo.png" alt="Paw Ville" width={58} height={58}/>
                <div><b>PAW VILLE</b><span>CLÍNICA VETERINÁRIA</span></div>
              </div>

              <nav className="workspace-nav" aria-label="Navegação principal">
                {visibleNav.map(item => <button key={item.name} className={`workspace-nav-link ${section === item.name ? "active" : ""}`} onClick={() => {setSection(item.name);setSearch("");}}><item.icon size={17}/><span>{item.name}</span></button>)}
                {role === "Administrador" && <button className={`workspace-nav-link ${section === "Equipe" ? "active" : ""}`} onClick={() => setSection("Equipe")}><Settings size={17}/><span>Equipe</span></button>}
              </nav>

              <div className="workspace-user-area">
                <span className="workspace-date">{new Date().toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"short"})}</span>
                <button className="workspace-notification" aria-label="Notificações" onClick={() => notify("Você está em dia com as notificações.")}><Bell size={18}/></button>
                <div className="workspace-user"><span className="workspace-avatar">{userName.slice(0,1).toUpperCase()}</span><span className="workspace-user-copy"><b>{userName}</b><small>{role}</small></span></div>
                <button className="workspace-logout" title="Sair do sistema" onClick={logout}><LogOut size={17}/></button>
              </div>
            </div>
          </header>

          <main className="workspace-main">
            <div className="workspace-context"><span><i/> AMBIENTE DE GESTÃO</span><b>{section}</b></div>
            <div className="content">
              {section === "Visão geral" && <Dashboard tutors={tutors} pets={pets} appointments={appointments} records={records} todayAppointments={todayAppointments} setSection={setSection} openNew={openNew} />}
              {section === "Tutores e pets" && <People tutors={tutors} pets={pets} search={search} setSearch={setSearch} openNew={openNew} removeTutor={removeTutor} removePet={removePet} />}
              {section === "Consultas" && <Appointments appointments={appointments} pets={pets} tutors={tutors} search={search} setSearch={setSearch} openNew={openNew} setAppointments={setAppointments} notify={notify}/>}
              {section === "Prontuários" && <Records records={records} pets={pets} search={search} setSearch={setSearch} openNew={openNew} />}
              {section === "Equipe" && <Team role={role} setRole={setRole} userName={userName} setUserName={setUserName}/>}
            </div>
            <footer className="workspace-footer"><span>PAW VILLE <i>•</i> Amor e cuidado em cada detalhe</span><span>Sistema de gestão veterinária</span></footer>
          </main>
        </div>
      )}
      {modal && <Modal type={modal} editing={editing} tutors={tutors} pets={pets} setTutors={setTutors} setPets={setPets} setAppointments={setAppointments} setRecords={setRecords} close={() => setModal("")} notify={notify}/>}
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </>
  );
}

function Heading({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:React.ReactNode}) {
  return <div className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function Dashboard({tutors,pets,appointments,records,todayAppointments,setSection,openNew}:any) {
  const orderedToday = [...todayAppointments].sort((a:Appointment,b:Appointment)=>a.time.localeCompare(b.time));
  const attentionPets = pets.filter((pet:Pet)=>Boolean(pet.notes?.trim())).slice(0,3);
  const recentPets = [...pets].slice(-3).reverse();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const dateLabel = new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"});

  return <div className="dashboard-page">
    <section className="dash-masthead">
      <div className="dash-masthead-copy">
        <span className="dash-kicker"><i/> CENTRAL DE CUIDADO</span>
        <h1>{greeting}, equipe Paw Ville<span>!</span></h1>
        <p>A rotina da clínica em um só lugar. Vamos cuidar de cada detalhe?</p>
        <div className="dash-date-line"><span className="dash-date-icon"><CalendarDays size={16}/></span><span>{dateLabel}</span><i/><span>{orderedToday.length} atendimentos na agenda</span></div>
      </div>
      <div className="dash-masthead-actions">
        <div className="dash-paw-seal"><PawPrint size={43}/><small>PAW<br/>VILLE</small></div>
        <button className="dash-book-button" onClick={()=>openNew("appointment")}><span className="dash-book-icon"><Plus size={19}/></span><span><b>Agendar consulta</b><small>Adicionar à agenda</small></span><ChevronRight size={17}/></button>
        <button className="dash-add-pet" onClick={()=>openNew("pet")}><Plus size={15}/> Cadastrar paciente</button>
      </div>
      <div className="dash-decor-circle dash-decor-one"/><div className="dash-decor-circle dash-decor-two"/>
    </section>

    <section className="dash-overview-strip">
      <div className="dash-overview-title"><span>VISÃO DA CLÍNICA</span><b>Um cuidado que se organiza.</b></div>
      <div className="dash-overview-metric"><span className="dash-metric-icon mint"><PawPrint size={17}/></span><div><strong>{pets.length}</strong><small>pacientes</small></div></div>
      <div className="dash-overview-metric"><span className="dash-metric-icon blue"><Users size={17}/></span><div><strong>{tutors.length}</strong><small>tutores</small></div></div>
      <div className="dash-overview-metric"><span className="dash-metric-icon lilac"><ClipboardList size={17}/></span><div><strong>{records.length}</strong><small>prontuários</small></div></div>
      <div className="dash-overview-note"><span className="dash-note-dot"/> Dados atualizados pela equipe</div>
    </section>

    <div className="dash-content-grid">
      <div className="dash-main-column">
        <section className="dash-agenda-section">
          <div className="dash-section-heading">
            <div><span className="dash-section-kicker">ACOMPANHAMENTO DO DIA</span><h2>Quem chega hoje?</h2><p>Os atendimentos programados para a clínica.</p></div>
            <button className="dash-text-action" onClick={()=>setSection("Consultas")}>Abrir agenda <ChevronRight size={16}/></button>
          </div>
          <div className="dash-agenda-board">
            <div className="dash-agenda-board-head"><div><span className="dash-live-dot"/> AGENDA DE HOJE</div><span>{orderedToday.length} {orderedToday.length===1?"consulta":"consultas"}</span></div>
            {orderedToday.length ? <div className="dash-timeline">
              {orderedToday.map((a:Appointment,index:number)=>{
                const pet=pets.find((p:Pet)=>p.id===a.petId);
                const tutor=tutors.find((t:Tutor)=>t.id===a.tutorId);
                const PetIcon=pet?.species==="Gato"?Cat:Dog;
                return <article className="dash-visit" key={a.id}>
                  <div className="dash-visit-time"><b>{a.time}</b><span className="dash-visit-rail"><i/></span></div>
                  <div className="dash-visit-card">
                    <div className={`dash-visit-avatar ${pet?.species==="Gato"?"cat":""}`}><PetIcon size={22}/></div>
                    <div className="dash-visit-info">
                      <div className="dash-visit-title"><h3>{pet?.name||"Paciente não encontrado"}</h3><span className={`dash-visit-status ${a.status==="Confirmada"?"is-confirmed":a.status==="Concluída"?"is-done":"is-waiting"}`}>{a.status}</span></div>
                      <p>{pet?.breed||"Espécie não informada"} <i/> {tutor?.name||"Tutor não encontrado"}</p>
                      <div className="dash-visit-details"><span><Stethoscope size={13}/> {a.vet}</span><span><ClipboardList size={13}/> {a.reason}</span></div>
                    </div>
                  </div>
                </article>;
              })}
            </div> : <div className="dash-empty-agenda"><span><CalendarDays size={25}/></span><b>Agenda tranquila por enquanto</b><p>Quando uma consulta for marcada, ela aparecerá aqui.</p><button onClick={()=>openNew("appointment")}><Plus size={15}/> Agendar primeiro atendimento</button></div>}
          </div>
        </section>

        <section className="dash-patients-section">
          <div className="dash-section-heading dash-patients-heading">
            <div><span className="dash-section-kicker">PEQUENOS PACIENTES</span><h2>Conheça quem está por aqui</h2><p>Os últimos animais adicionados à clínica.</p></div>
            <button className="dash-text-action" onClick={()=>setSection("Tutores e pets")}>Ver pacientes <ChevronRight size={16}/></button>
          </div>
          <div className="dash-patient-cards">
            {recentPets.length ? recentPets.map((pet:Pet)=>{
              const tutor=tutors.find((t:Tutor)=>t.id===pet.tutorId);
              const PetIcon=pet.species==="Gato"?Cat:Dog;
              return <article className="dash-patient-card" key={pet.id}>
                <div className={`dash-patient-icon ${pet.species==="Gato"?"cat":""}`}><PetIcon size={22}/></div>
                <div className="dash-patient-card-copy"><b>{pet.name}</b><span>{pet.breed||pet.species}</span><small>{tutor?.name||"Tutor não encontrado"}</small></div>
                <span className="dash-patient-type">{pet.species}</span>
              </article>;
            }) : <div className="dash-no-pets">Nenhum paciente cadastrado ainda.</div>}
          </div>
        </section>
      </div>

      <aside className="dash-side-column">
        <section className="dash-care-card">
          <div className="dash-care-card-head"><span>PAINEL DE CUIDADO</span><HeartPulse size={19}/></div>
          <div className="dash-care-number">{pets.length.toString().padStart(2,"0")}</div>
          <h3>vidas sob nossos cuidados</h3>
          <p>Cada cadastro ajuda a equipe a oferecer um atendimento mais próximo e organizado.</p>
          <div className="dash-care-divider"/>
          <div className="dash-care-foot"><span><Users size={14}/> {tutors.length} responsáveis</span><span><CalendarDays size={14}/> {orderedToday.length} hoje</span></div>
        </section>

        <section className="dash-attention-card">
          <div className="dash-attention-heading"><div><span className="dash-section-kicker">LEMBRETES DA FICHA</span><h3>Olhar com carinho</h3></div><span className="dash-attention-icon"><AlertCircle size={17}/></span></div>
          {attentionPets.length ? <div className="dash-attention-list">{attentionPets.map((pet:Pet)=><div className="dash-attention-item" key={pet.id}><span className="dash-attention-paw"><PawPrint size={15}/></span><div><b>{pet.name}</b><p>{pet.notes}</p></div></div>)}</div> : <p className="dash-no-attention">Nenhuma observação especial cadastrada nas fichas dos pets.</p>}
          <button className="dash-inline-action" onClick={()=>setSection("Tutores e pets")}>Consultar fichas <ChevronRight size={15}/></button>
        </section>

        <section className="dash-shortcuts-card">
          <span className="dash-section-kicker">ACESSO RÁPIDO</span><h3>O que você precisa fazer?</h3>
          <button onClick={()=>openNew("tutor")}><span><Users size={16}/></span><b>Novo tutor</b><ChevronRight size={15}/></button>
          <button onClick={()=>openNew("record")}><span><ClipboardList size={16}/></span><b>Registrar atendimento</b><ChevronRight size={15}/></button>
          <button onClick={()=>setSection("Consultas")}><span><Clock3 size={16}/></span><b>Organizar agenda</b><ChevronRight size={15}/></button>
        </section>
      </aside>
    </div>
  </div>;
}
function Stat({icon:Icon,label,value,note,tone}:any){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>}
function PetLine({pet,tutors}:any){const tutor=tutors.find((t:Tutor)=>t.id===pet.tutorId);return <div className="pet-line"><div className={`pet-avatar ${pet.species==="Gato"?"cat":""}`}>{pet.species==="Gato"?<Cat/>:<Dog/>}</div><div className="pet-info"><b>{pet.name}</b><small>{pet.breed} · {tutor?.name||"Tutor não encontrado"}</small></div><span className="species-tag">{pet.species}</span></div>}
function AppointmentLine({item,pets,tutors}:any){const pet=pets.find((p:Pet)=>p.id===item.petId);const tutor=tutors.find((t:Tutor)=>t.id===item.tutorId);return <div className="appointment-line"><div className="time-box">{item.time}</div><div className="appointment-pet"><b>{pet?.name||"Pet removido"}</b><small>{tutor?.name||"Tutor não encontrado"} · {item.reason}</small></div><div className="appointment-vet"><Stethoscope size={15}/>{item.vet}</div><span className={`status ${item.status==="Confirmada"?"confirmed":"waiting"}`}>{item.status}</span></div>}
function Empty({icon:Icon,title,text}:any){return <div className="empty"><div><Icon size={25}/></div><b>{title}</b><p>{text}</p></div>}
function SearchBar({value,onChange,placeholder}:any){return <div className="searchbar"><Search size={18}/><input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></div>}
function People({tutors,pets,search,setSearch,openNew,removeTutor,removePet}:any){
  const filteredPets=pets.filter((p:Pet)=>`${p.name} ${p.breed} ${tutors.find((t:Tutor)=>t.id===p.tutorId)?.name}`.toLowerCase().includes(search.toLowerCase()));
  const filteredTutors=tutors.filter((t:Tutor)=>`${t.name} ${t.phone} ${t.email}`.toLowerCase().includes(search.toLowerCase()));
  return <><Heading eyebrow="CADASTROS" title="Tutores & pacientes" description="Todas as informações importantes, pertinho de você." action={<button className="primary-btn" onClick={()=>openNew("tutor")}><Plus size={17}/> Novo tutor</button>}/><div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Buscar por nome, raça, tutor ou telefone..."/><button className="outline-btn" onClick={()=>openNew("pet")}><Plus size={16}/> Cadastrar pet</button></div><div className="section-row"><div><h3>Pacientes cadastrados <span className="count">{filteredPets.length}</span></h3><p>Ficha dos animais e seus responsáveis</p></div></div><div className="pet-grid">{filteredPets.map((p:Pet)=><div className="patient-card" key={p.id}><div className="patient-card-top"><div className={`large-pet-avatar ${p.species==="Gato"?"cat":""}`}>{p.species==="Gato"?<Cat/>:<Dog/>}</div><div className="patient-actions"><button onClick={()=>openNew("pet",p)} title="Editar"><Pencil size={16}/></button><button onClick={()=>removePet(p.id)} title="Excluir"><Trash2 size={16}/></button></div></div><h3>{p.name}</h3><span className="species-tag">{p.species}</span><p>{p.breed} · {p.age}</p><div className="patient-owner"><Users size={15}/>{tutors.find((t:Tutor)=>t.id===p.tutorId)?.name||"Tutor não encontrado"}</div>{p.notes&&<small className="pet-note">Observação: {p.notes}</small>}</div>)}</div><div className="section-row tutor-heading"><div><h3>Tutores <span className="count">{filteredTutors.length}</span></h3><p>Informações de contato dos responsáveis</p></div></div><div className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Nome</th><th>Telefone</th><th>E-mail</th><th>Animais</th><th>Ações</th></tr></thead><tbody>{filteredTutors.map((t:Tutor)=><tr key={t.id}><td><b>{t.name}</b></td><td>{t.phone}</td><td>{t.email}</td><td>{pets.filter((p:Pet)=>p.tutorId===t.id).length}</td><td><div className="row-actions"><button onClick={()=>openNew("tutor",t)}><Pencil size={15}/></button><button onClick={()=>removeTutor(t.id)}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div>{!filteredTutors.length&&<Empty icon={Users} title="Nenhum tutor encontrado" text="Tente alterar sua busca ou cadastre um novo tutor."/>}</div></>;
}
function Appointments({appointments,pets,tutors,search,setSearch,openNew,setAppointments,notify}:any){
  const filtered=appointments.filter((a:Appointment)=>`${pets.find((p:Pet)=>p.id===a.petId)?.name} ${tutors.find((t:Tutor)=>t.id===a.tutorId)?.name} ${a.vet} ${a.date}`.toLowerCase().includes(search.toLowerCase())).sort((a:Appointment,b:Appointment)=>(a.date+a.time).localeCompare(b.date+b.time));
  return <><Heading eyebrow="ORGANIZAÇÃO DA ROTINA" title="Agenda de consultas" description="Visualize, organize e acompanhe os atendimentos." action={<button className="primary-btn" onClick={()=>openNew("appointment")}><Plus size={17}/> Agendar consulta</button>}/><div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Buscar por pet, tutor ou veterinário..."/><span className="result-count">{filtered.length} consultas</span></div><div className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Data e hora</th><th>Paciente</th><th>Tutor</th><th>Veterinário</th><th>Motivo</th><th>Status</th><th>Ações</th></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td><b>{new Date(a.date+"T12:00:00").toLocaleDateString("pt-BR")}</b><small className="table-sub">{a.time}</small></td><td>{pets.find((p:Pet)=>p.id===a.petId)?.name||"—"}</td><td>{tutors.find((t:Tutor)=>t.id===a.tutorId)?.name||"—"}</td><td>{a.vet}</td><td>{a.reason}</td><td><span className={`status ${a.status==="Confirmada"?"confirmed":a.status==="Concluída"?"done":"waiting"}`}>{a.status}</span></td><td><div className="row-actions"><button title="Editar" onClick={()=>openNew("appointment",a)}><Pencil size={15}/></button><button title="Excluir" onClick={()=>{setAppointments((v:Appointment[])=>v.filter(x=>x.id!==a.id));notify("Consulta removida.");}}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div>{!filtered.length&&<Empty icon={CalendarDays} title="Nenhuma consulta encontrada" text="Agende um atendimento para preencher a agenda."/>}</div></>;
}
function Records({records,pets,search,setSearch,openNew}:any){
  const filtered=records.filter((r:RecordItem)=>`${pets.find((p:Pet)=>p.id===r.petId)?.name} ${r.vet} ${r.diagnosis}`.toLowerCase().includes(search.toLowerCase())).sort((a:RecordItem,b:RecordItem)=>b.date.localeCompare(a.date));
  return <><Heading eyebrow="SAÚDE E ACOMPANHAMENTO" title="Prontuários veterinários" description="O histórico de cada paciente, registrado com carinho." action={<button className="primary-btn" onClick={()=>openNew("record")}><Plus size={17}/> Novo prontuário</button>}/><div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Buscar por animal, diagnóstico ou veterinário..."/><span className="result-count">{filtered.length} registros</span></div><div className="record-list">{filtered.map(r=><div className="panel record-card" key={r.id}><div className="record-date"><ClipboardList size={18}/><span>{new Date(r.date+"T12:00:00").toLocaleDateString("pt-BR")}</span></div><div className="record-body"><h3>{pets.find((p:Pet)=>p.id===r.petId)?.name||"Paciente"}</h3><small>Atendido por {r.vet}</small><div className="record-columns"><div><b>Diagnóstico</b><p>{r.diagnosis}</p></div><div><b>Tratamento</b><p>{r.treatment}</p></div></div>{r.notes&&<p className="record-notes">{r.notes}</p>}</div></div>)}{!filtered.length&&<div className="panel"><Empty icon={ClipboardList} title="Nenhum prontuário registrado" text="Os atendimentos registrados aparecerão aqui para consulta."/><div className="empty-action"><button className="primary-btn" onClick={()=>openNew("record")}><Plus size={16}/> Registrar atendimento</button></div></div>}</div></>;
}
function Team({role,setRole,userName,setUserName}:any){return <><Heading eyebrow="ADMINISTRAÇÃO" title="Equipe e acessos" description="Defina o perfil de demonstração para visualizar as permissões de cada função."/><div className="panel team-panel"><div className="team-avatar"><Stethoscope size={28}/></div><h3>Perfil em uso</h3><p>Esta versão demonstra a separação de telas por tipo de usuário.</p><label>Nome exibido<input value={userName} onChange={e=>setUserName(e.target.value)}/></label><label>Perfil de acesso<select value={role} onChange={e=>setRole(e.target.value)}><option>Administrador</option><option>Recepcionista</option><option>Veterinário</option></select></label><div className="role-explain"><b>{role}</b><p>{role==="Administrador"?"Acesso ao painel, cadastros, consultas, prontuários e configurações da equipe.":role==="Recepcionista"?"Acesso ao painel, cadastros de tutores e animais e organização das consultas.":"Acesso ao painel, agenda de consultas e prontuários veterinários."}</p></div></div></>}

function Modal({type,editing,tutors,pets,setTutors,setPets,setAppointments,setRecords,close,notify}:any){
  const [form,setForm]=React.useState<any>(editing||{});
  const change=(key:string,value:string)=>setForm((v:any)=>({...v,[key]:value}));
  const titles:any={tutor:editing?"Editar tutor":"Cadastrar tutor",pet:editing?"Editar animal":"Cadastrar animal",appointment:editing?"Editar consulta":"Agendar consulta",record:"Registrar atendimento"};
  function save(e:React.FormEvent){e.preventDefault();
    if(type==="tutor"){const item={...form,id:editing?.id||uid()};setTutors((v:Tutor[])=>editing?v.map(x=>x.id===item.id?item:x):[...v,item]);}
    if(type==="pet"){const item={...form,id:editing?.id||uid()};setPets((v:Pet[])=>editing?v.map(x=>x.id===item.id?item:x):[...v,item]);}
    if(type==="appointment"){const item={...form,id:editing?.id||uid(),status:form.status||"Confirmada"};setAppointments((v:Appointment[])=>editing?v.map(x=>x.id===item.id?item:x):[...v,item]);}
    if(type==="record"){setRecords((v:RecordItem[])=>[{...form,id:uid()},...v]);}
    notify("Informações salvas com sucesso!");close();
  }
  const field=(label:string,key:string,placeholder="",required=true,typeInput="text")=><label>{label}<input type={typeInput} required={required} value={form[key]||""} placeholder={placeholder} onChange={e=>change(key,e.target.value)}/></label>;
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><form className="modal-card" onSubmit={save}><div className="modal-head"><div><span className="eyebrow">PAW VILLE · CADASTRO</span><h2>{titles[type]}</h2></div><button type="button" className="modal-close" onClick={close}><X/></button></div>
    {type==="tutor"&&<div className="form-grid">{field("Nome completo","name","Nome do tutor")}{field("Telefone","phone","(00) 00000-0000")}{field("E-mail","email","email@exemplo.com",false,"email")}{field("Bairro / endereço","address","Endereço",false)}</div>}
    {type==="pet"&&<div className="form-grid">{field("Nome do animal","name","Nome do pet")}<label>Espécie<select required value={form.species||"Cachorro"} onChange={e=>change("species",e.target.value)}><option>Cachorro</option><option>Gato</option><option>Outro</option></select></label>{field("Raça","breed","Raça ou SRD")}{field("Idade","age","Ex.: 2 anos")}<label className="full-field">Tutor responsável<select required value={form.tutorId||""} onChange={e=>change("tutorId",e.target.value)}><option value="">Selecione um tutor</option>{tutors.map((t:Tutor)=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label><label className="full-field">Observações<textarea value={form.notes||""} onChange={e=>change("notes",e.target.value)} placeholder="Alergias, comportamento, cuidados especiais..."/></label></div>}
    {type==="appointment"&&<div className="form-grid"><label className="full-field">Animal<select required value={form.petId||""} onChange={e=>{const pet=pets.find((p:Pet)=>p.id===e.target.value);change("petId",e.target.value);if(pet)change("tutorId",pet.tutorId);}}><option value="">Selecione o paciente</option>{pets.map((p:Pet)=><option key={p.id} value={p.id}>{p.name} · {p.species}</option>)}</select></label><label>Data<input type="date" required value={form.date||today} onChange={e=>change("date",e.target.value)}/></label>{field("Horário","time","",true,"time")}{field("Veterinário","vet","Nome do profissional")}<label>Motivo<select value={form.reason||"Consulta de rotina"} onChange={e=>change("reason",e.target.value)}><option>Consulta de rotina</option><option>Vacinação</option><option>Retorno</option><option>Exame</option><option>Emergência</option><option>Outro</option></select></label><label>Status<select value={form.status||"Confirmada"} onChange={e=>change("status",e.target.value)}><option>Confirmada</option><option>Aguardando</option><option>Concluída</option><option>Cancelada</option></select></label></div>}
    {type==="record"&&<div className="form-grid"><label className="full-field">Paciente<select required value={form.petId||""} onChange={e=>change("petId",e.target.value)}><option value="">Selecione o paciente</option>{pets.map((p:Pet)=><option key={p.id} value={p.id}>{p.name} · {p.species}</option>)}</select></label>{field("Data do atendimento","date","",true,"date")}{field("Veterinário responsável","vet","Nome do profissional") }<label className="full-field">Diagnóstico<textarea required value={form.diagnosis||""} onChange={e=>change("diagnosis",e.target.value)} placeholder="Descreva o diagnóstico..."/></label><label className="full-field">Tratamento / prescrição<textarea required value={form.treatment||""} onChange={e=>change("treatment",e.target.value)} placeholder="Descreva o tratamento indicado..."/></label><label className="full-field">Observações adicionais<textarea value={form.notes||""} onChange={e=>change("notes",e.target.value)} placeholder="Observações relevantes..."/></label></div>}
    <div className="modal-footer"><button type="button" className="outline-btn" onClick={close}>Cancelar</button><button type="submit" className="primary-btn"><Check size={17}/> Salvar informações</button></div>
  </form></div>;
}