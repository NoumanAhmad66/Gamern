import "./initialloader.css"

const InitialLoader = () => {
  return (
    <>
        <div className="initial-loader">
      <div className="loader-container">
        <div className="circular-loader"></div>
        <div className="pixel-loader"></div>
      </div>
      <div className="loading-text">LOADING GAMERN...</div>
    </div>
    </>
  )
}

export default InitialLoader