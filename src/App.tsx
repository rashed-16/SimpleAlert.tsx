import Alert from "./components/Alert/Alert";
import { CircleOff ,CircleAlert,TriangleAlert,Bell,CheckCheck} from 'lucide-react';
const App = () => {
  return (
    <div style={{margin : "2rem"}}>

      <Alert 
      type={"alert-error"} icon={<CircleOff size={20} />} 
      title={"Something went wrong"}
      description="Something went wrong while processing your request.
       Please try again later or check your connection."/>

       <Alert 
      type={"alert-warning"} icon={<TriangleAlert size={20} />} 
      title={"Tips & tricks"}
      description="Here’s a helpful tip: remember to save your work regularly to 
      avoid losing important progress."/>

       <Alert
       type={"alert-info"} icon={<CircleAlert size={20} />} 
      title={"Note"}
      description="Please note that results
       may vary depending on your settings, 
      device type, or current configuration."/>

       <Alert 
      type={"alert-default"} icon={<Bell size={20} />} 
      title={"Upgrade your plan"}
      description="Upgrade your plan to unlock more features, 
      improve performance, and enjoy a better overall experience."/>

       <Alert 
      type={"alert-success"} icon={<CheckCheck size={20} />} 
      title={"Your order has been processed"}
      description="Your order has been successfully processed. You’ll receive further
       updates and confirmation details very soon."/>
    </div>
  );
};

export default App;
