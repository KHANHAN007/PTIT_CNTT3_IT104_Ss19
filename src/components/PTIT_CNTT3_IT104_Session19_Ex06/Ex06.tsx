import React from 'react'

function Ex06() {
    const [lastKey, setLastKey] = React.useState("");

    React.useEffect (() => {
        const hanldeKeyDown = (e: KeyboardEvent) => setLastKey(e.key);
        
        document.addEventListener("keydown", hanldeKeyDown);

        return () => window.removeEventListener("keydown", hanldeKeyDown);
    }, []);
  return (
    <div>
      <p>Last key pressed: {lastKey}</p>
    </div>
  )
}

export default Ex06
