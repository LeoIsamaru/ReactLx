
import { useState } from "react";

export default function Delete() {
    const [isActive, setActive] = useState(false);

    function handleClick() {
        setActive(!isActive);
    }

    return (
        <div>
            {isActive && (
                <div
                    data-testid="alert"
                    id="alert"
                    onClick={handleClick}
                >
                    <h2>Are you sure?</h2>
                    <p>These changes can't be reverted!</p>
                    <button className="btn btn-warning" >Proceed</button>
                </div>
            )}

            <button className="btn btn-danger" onClick={handleClick}>
                Delete
            </button>
        </div>
    );
}


// ou em ternario:

