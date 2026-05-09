import { useState } from "react";

export default function Player({ name, symbole, isActive, onChangeName }) {

    const [playerName, setPlayerName] = useState(name);
    const [isEditing, setEditing] = useState(false);

    function handleEdit() {
        setEditing(prev => !prev);
    }

    function handleNamechange(event) {
        setPlayerName(event.target.value);
        onChangeName(event.target.value);
    }

    return (
        <li className={isActive ? 'active' : ''}>
            <span className="player">
                {isEditing ? (<input type="text" value={playerName} onChange={handleNamechange}></input>) : (<span className="player-name">{playerName}</span>)}

                <span className="player-symbole">{symbole}</span>
            </span>
            <button onClick={handleEdit}>{isEditing ? "save" : "Edit"}</button>
        </li>

    );
}