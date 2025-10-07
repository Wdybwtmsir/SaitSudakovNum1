import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import './app.scss'
import About from './About/About.jsx'
import Step from './Step/Step.jsx'
import Partner from './Partner/Partner.jsx'
import Offer from './Offer/Offer.jsx'
import Mission from './Mission/Mission.jsx'
import Mark from './Mark/Mark.jsx'
import Contract from './Contract/Contract.jsx'
import Blog from './Blog/Blog.jsx'
import Header from './header/Header';
import Header2 from './header2/Header2';
import Single from './Single/Single.jsx';
import Production  from './Production/Production.jsx';
import MissionFactory from './MissionFactory/MissionFactory.jsx';
import Pol from './Pol/Pol.jsx';
import Footer from './footer/Footer';
import Seo from './Seo/Seo.jsx';
import Icon from './Icon/Icon.jsx';
import MisCh from './MisCh/MisCh.jsx';
import Center from './Center/Center.jsx';
import Him from './Him/Him.jsx';

import {mission2, chim, ag_tech, chim_create, mission1} from './data.js'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
          <main>
            <Header></Header>
            <About></About>
            <Step></Step>
            <Contract></Contract>
            <Mark></Mark>
            <Mission title={mission2.title} text1={mission2.text1} text2={mission2.text2} image={mission2.img}></Mission>
            <Partner></Partner>
            <Blog></Blog>
            <Offer></Offer>
            </main>
          </>
        }/>
        <Route path="/about" element={
          <main>
              <Header2></Header2>
              <Single title="о компании"/>
              <Production></Production>
              <Icon></Icon>
              <MissionFactory title={mission1.title} text1={mission1.text1} text2={mission1.text2} img={mission1.img} ul1={mission1.ul1} ul2={mission1.ul2}></MissionFactory>
              <Mission title={mission2.title} text1={mission2.text1} text2={mission2.text2} image={mission2.img}></Mission>
              <Center></Center>
              <Partner></Partner>
              <Offer></Offer>
          </main>
        }/>
        <Route path="/contract_product" >
              <Route index element={
                <main>
                <Header2></Header2>
                <Single title="Контрактное производство"/>
                  <Contract></Contract>
                  <Seo></Seo>
                  <Offer></Offer>
              </main>
              }/>
              <Route path='avtohim' element={
                <main>
                <Header2></Header2>
                <Single title="Автомобильная химия"/>
                <MisCh title={chim.title} text1={chim.text1} text2={chim.text2} image={chim.img}></MisCh>
                <Icon/>
                <MissionFactory title={chim_create.title} text1={chim_create.text1} text2={chim_create.text2} img={chim_create.img} ul1={chim_create.ul1} ul2={chim_create.ul2}></MissionFactory>
                  <Him></Him>
                  <Center/>
                  <Step></Step>
                  <Partner></Partner>
                  <Offer></Offer>
              </main>
              }/>
        </Route>
         <Route path="/own_product" element={
          <main>
            <Header2></Header2>
             <Single title="Собственные торговые марки"/>
              <Mark></Mark>
              <Offer></Offer>
          </main>
        }/>
        <Route path="/product_ag-tech" element={
          <main>
            <Header2></Header2>
             <Single title="Автохимия AG_TECH"/>
              <MisCh title={ag_tech.title} text1={ag_tech.text1} text2={ag_tech.text2} image={ag_tech.img}></MisCh>
             <Icon/>
             <Center></Center>
              <Step></Step>
              <Partner></Partner>
              <Offer></Offer>
          </main>
        }/>
        <Route path="/blog" element={
          <main>
            <Header2></Header2>
             <Single title="Блог"/>
              <Blog></Blog>
              <Offer></Offer>
          </main>
        }/>
         <Route path="/blog-more" element={
          <main>
            <Header2></Header2>
             <Single title="Современная методология разработки одухотворила всех причастных"/>
              <Blog></Blog>
              <Offer></Offer>
          </main>
        }/>
        <Route path="/contact" element={
          <main>
             
            <Header2></Header2>
            <Single title="Контакты"/>
              <Offer></Offer>
          </main>
        }/>
        <Route path="/politics" element={
          <main>
            <Header2></Header2>
             <Single title="Политика конфиденциальности"/>
             <Pol></Pol>
          </main>
        }/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

