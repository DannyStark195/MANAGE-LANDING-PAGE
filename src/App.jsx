import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Main from './components/Main.jsx'
import TabletPatternBg from './components/TabletPatternBg.jsx'

function App(){
  return (
    <div id="top" className="relative overflow-hidden min-h-screen font-vietnam text-primary-blue">
          <TabletPatternBg />
          <div className="relative z-10">
            <Header />
            <Main />
            <Footer />
          </div>
    </div>
  )
}
export default App
