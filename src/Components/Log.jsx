export default function Log({ gameLog }) {
    return (
        <ol id="log">
            {gameLog.map((entry, index) => {
                return (
                    <li key={index}>
                        {entry.player} selected ({entry.row},{entry.col})
                    </li>
                );
            })}
        </ol>
    );
}