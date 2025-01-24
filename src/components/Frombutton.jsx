

const Frombutton = ({ onClick, label = "Start Earning", className = ""  }) => {
   
  return (
    <div className={`lg:flex lg:gap-x-4 ${className}`}>
    <button to="/" className="btn-2" onClick={onClick}>{label}</button>
</div>
  )
}

export default Frombutton