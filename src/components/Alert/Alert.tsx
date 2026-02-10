import { X } from 'lucide-react';
import type {AlertTypes} from '../../types'; 
import "./index.scss"
import type { ReactNode } from 'react';
interface IProps{
  type: AlertTypes;
  icon: ReactNode;
  title: string;
  description?: string;
}
const Alert = ({type= "alert-error" , icon , title,description}: IProps) => {
  return (
  <div className={type}>
   <div className="alert-header">
    <div className="title">
      <span>
         {icon}
      </span>
      <h4>{title}</h4>
    </div>
     <X className="close" size={20} />
   </div>
    
    <p>
    {description}
    </p>
  </div>
  );
};

export default Alert;
