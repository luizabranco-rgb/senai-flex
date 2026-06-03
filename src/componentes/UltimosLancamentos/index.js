import styled from 'styled-components'
import titanic from '../../imagens/titanic.png'
import para from '../../imagens/parasempre.png'
import simplesmente from '../../imagens/simplismenteacontece.png'
import sorria from '../../imagens/sorria.png'
const lancamentos = [
{ nome: 'Titanic', id: 1, src: titanic },
{ nome: 'Para Sempre', id: 2, src: para },
{ nome: 'Simplesmente Acontece', id: 3, src: simplesmente },
{ nome: 'Sorria', id: 4, src: sorria }
]
const LancamentosContainer = styled.section`
background-color: #f5f5f5;
padding: 50px 0;
text-align: center;
`
const Titulo = styled.h2`
color: #111;
font-size: 32px;
`
const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`
const FilmeCard = styled.div`
background-color: #fff;
width: 180px;
padding: 20px;

border-radius: 10px;
`
const Capa = styled.img`
width: 100px;
`
function UltimosLancamentos() {
return (
<LancamentosContainer>
<Titulo>Últimos Lançamentos</Titulo>
<Filmes>
{lancamentos.map(filme => (
<FilmeCard>
<Capa src={filme.src} alt={filme.nome} />
<p>{filme.nome}</p>
</FilmeCard>
))}
</Filmes>
</LancamentosContainer>
)
}
export default UltimosLancamentos