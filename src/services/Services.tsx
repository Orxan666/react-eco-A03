import serviceData from '../assets/data/serviceData.ts'
import './services.scss'
const Services = () => {
  return (
    <div className='serviceSection'>
      {serviceData.map((item, index) => (
        <div className='box' key={index} style={{ background: `${item.bg}` }}>
          <span><i className={item.icon}></i></span>
          <h5>{item.title}</h5>
        </div>
      ))}
    </div>
  )
}

export default Services 