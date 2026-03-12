/* eslint-disable no-undef */
import Footer from "./components/Footer";
import HabitCard from "./components/HabitCard";
import HabitList from "./components/HabitList";
import BemVindo from "./components/BemVindo";
import Cabecalho from "./components/Cabecalho";
import SecaoHabitos from "./components/SecaoHabitos";

const habits = [
  { id: 1, titulo: "Exercício", meta: 5, ativo: true, diasFeitos: 5 },
  { id: 2, titulo: "Leitura", meta: 7, ativo: true, diasFeitos: 3 },
  { id: 3, titulo: "Meditação", meta: 7, ativo: false, diasFeitos: 0 },
  { id: 4, titulo: "Hidratação", meta: 7, ativo: true, diasFeitos: 6 },
];


const rgb = [
  r = [
    255, 0, 0
  ],
  g = [
    0, 255, 0 
  ],
  b = [
    0, 0, 255
  ]
]
console.log(rgb[1][1]) // 255
function App() {
  return (
    <div className="container">
      <Cabecalho
        titulo="My Daily Habits"
        descricao="Construindo uma rotina melhor, um hábito por vez."
      />
      <BemVindo nomeUsuario="Welder" totalHabitos={5} />
      <SecaoHabitos titulo="Meus Hábitos">
        <HabitList habits={habits} />
      </SecaoHabitos>
      <HabitCard
        titulo="Exercício"
        meta={5}
        ativo={true}
        diasFeitos={7}
        categoria="Geral"
      >
        <HabitList habits={habits} />
      </HabitCard>
      <Footer />
    </div>
  );
}
export default App;
