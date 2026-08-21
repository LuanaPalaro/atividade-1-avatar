import Avatar from './components/Avatar'
function App() {
    return (
        <div>
            <h2>Usuários</h2>
            <div>
                <Avatar nome="Felipe dev92" foto="8" online={true} />
                <Avatar nome="Odair dev92" foto="6" online={false} />
                <Avatar nome="Luana dev92" foto="11" online={true} />
                <Avatar nome="Richard dev92" foto="9" online={true} />
            </div>
        </div>
    );
}
 export default App
