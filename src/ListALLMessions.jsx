import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTrash, faPen } from '@fortawesome/free-solid-svg-icons';
import './MessionNon.css';

export default function ListALLMessions({ missions, setMissions }) {
    const Edit = <FontAwesomeIcon icon={faPen} />;
    const CheckIcon = <FontAwesomeIcon icon={faCheck} />
    const DeleteICON = <FontAwesomeIcon icon={faTrash} />;

    const handleClick = (action, id) => {
        switch(action) {
            case 'edit':
                const newTitle = prompt("Edit the title", missions.find(item => item.IdMeSion === id)?.title);
                const newDescrip = prompt("Edit the description", missions.find(item => item.IdMeSion === id)?.description);
                if (newTitle && newDescrip) {
                    const updatedList = missions.map(item => 
                        item.IdMeSion === id 
                            ? { ...item, title: newTitle, description: newDescrip }
                            : item
                    );
                    setMissions(updatedList);
                }
                break;
            case 'check':
                const updatedList = missions.map(item => 
                    item.IdMeSion === id 
                        ? { ...item, status: item.status === "done" ? "not done" : "done" }
                        : item
                );
                setMissions(updatedList);
                break;
            case 'delete':
                const filteredList = missions.filter(item => item.IdMeSion !== id);
                setMissions(filteredList);
                break;
            default:
                break;
        }
    };

    return (
        <div style={{
            padding: '0',
            margin: 'auto 0',
            width: '100%',
        }}>
            {missions.map((mesion) => (
                <div
                    key={mesion.IdMeSion}
                    className="MessionNon"
                    style={{
                        padding: '0',
                        margin: '20px 0',
                        display: 'flex',
                        flexDirection: 'row-reverse',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: mesion.status === "done" ? '#e0e0e0' : '#ffffff',
                        width: '100%',
                        borderRadius: '8px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                >
                    <div 
                        className="MessionNon-Title"
                        style={{ padding: '0 10px' }}
                    >
                        <h2 style={{
                            color: mesion.status === "done" ? 'gray' : 'black',
                            fontSize: '1.2rem',
                            textDecoration: mesion.status === "done" ? 'line-through' : 'none',
                            margin: '8px 0'
                        }}>
                            {mesion.title}
                        </h2>
                        <h3 style={{ 
                            color: 'gray', 
                            fontSize: '1rem',
                            margin: '8px 0' 
                        }}>
                            {mesion.description}
                        </h3>
                    </div>
                    <div className="MessionNon-Buttons">
                        <button onClick={() => handleClick('delete', mesion.IdMeSion)}>
                            {DeleteICON}
                        </button>
                        <button onClick={() => handleClick('edit', mesion.IdMeSion)}>
                            {Edit}
                        </button>
                        <button onClick={() => handleClick('check', mesion.IdMeSion)}>
                            {CheckIcon}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}


