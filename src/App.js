import style from './App.module.css';
import {Counter} from "./components/counter/counter";
import {FeaturedProperties} from "./components/featuredProperties/featuredProperties";
import {Download} from "./components/download/download";
import {Footer} from "./components/footer/footer"

const App = () => {
  return (
      <div>
          <div className={style.App}>
              <FeaturedProperties/>
              <Download/>
              <Footer/>
          </div>
          {/*<Download/>*/}
      </div>
  );
}

export default App;
