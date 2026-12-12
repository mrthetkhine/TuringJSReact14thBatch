'use client';
import Image from "next/image";
import styles from "./page.module.css";
import HelloWorld from "@/app/components/HelloWorld";
import Profile from "@/app/components/Profile";
import Gallery from "@/app/components/Gallery";
import JSXDemo from "@/app/components/JSXDemo";
import Greeting from "@/app/components/Greeting";
import Container from "@/app/components/Container";
import Bordered from "@/app/components/Bordered";
import Dashboard from "@/app/components/conditional-render/Dashboard";
import NullDemo from "@/app/components/conditional-render/NullDemo";
import AccountProfile from "@/app/components/conditional-render/AccountProfile";
import ListDemo from "@/app/components/ListDemo";
import EventDemo from "@/app/components/EventDemo";
import EventPropagation from "@/app/components/EventPropagation";
import Counter from "@/app/components/Counter";
import ObjectState from "@/app/components/ObjectState";
import StateList from "@/app/components/StateList";
import ReconDemo from "@/app/components/reconcilation/ReconDemo";
import SamePosition from "@/app/components/reconcilation/SamePosition";
import SamePositionPropertyChange from "@/app/components/reconcilation/SamePositionPropertyChange";
import DifferentComponent from "@/app/components/reconcilation/DifferentComponent";
import DifferntKey from "@/app/components/reconcilation/DifferntKey";
import CounterWithReducer from "@/app/components/CounterWithReducer";
import TodoWithReducer from "@/app/components/reducer/TodoWithReducer";
import WhyContext from "@/app/components/WhyContext";
import ContextDemo from "@/app/components/ContextDemo";
import TodoWithContext from "@/app/components/TodoWithContext";
import WhyRef from "@/app/components/ref/WhyRef";
import FocusInput from "@/app/components/ref/FocusInput";
import CompRef from "@/app/components/ref/CompRef";
import VideoPlayer from "@/app/components/effect/VideoPlayer";
import EffectDemo from "@/app/components/effect/EffectDemo";
import FetchTodo from "@/app/components/effect/FetchTodo";
import CleanUp from "@/app/components/effect/CleanUp";
import FetchUser from "@/app/components/hook/FetchUser";
import FilterableProductTableDemo from "@/app/components/FilterableProductTableDemo";
import TabDemo from "@/app/components/tab/TabDemo";
import DataGridDemo from "@/app/components/datagrid/DataGridDemo";
import WhyHoc from "@/app/components/pattern/hoc/WhyHoc";
import HocDemo from "@/app/components/pattern/hoc/HocDemo";
import WhyRenderProp from "@/app/components/pattern/render-prop/WhyRenderProp";
import RenderProp from "@/app/components/pattern/render-prop/RenderProp";
import SimpleForm from "@/app/components/form-demo/SimpleForm";
import ComplexForm from "@/app/components/form-demo/ComplexForm";
import CustomFormDemo from "@/app/components/customform/CustomFormDemo";

export default function Home() {
    console.log('Home page ');
  return (
    <div className={styles.page}>
      {/*<h1>Hello from Next.js</h1>*/}
       {/* <HelloWorld/>*/}
       {/* <Profile
            profile={{
                name:"One",
                url:"https://react.dev/images/docs/scientists/MK3eW3Am.jpg"
            }}
            />*/}
        {/*<Gallery/>
        <Greeting/>*/}
        {/*<JSXDemo/>*/}
       {/* <Greeting message={"Hi"}/>*/}



        {/*<Container style={{
                color:'green'
            }}
            message={"Foward props"}
        />*/}
        {/*<Bordered>
            <Greeting message="Hello"/>
            <Profile
                profile={{
                    name:"One",
                    url:"https://react.dev/images/docs/scientists/1bX5QH6.jpg"
                }}
                width={50}
                height={50}
            />
        </Bordered>

        <Bordered>
            <h3>Test bordered</h3>
        </Bordered>*/}
        {/*<Dashboard role={'admin'}></Dashboard>
        <Dashboard role={'user'}></Dashboard>*/}
        {/*<NullDemo flag={true}/>
        <h1>Another</h1>
        <NullDemo flag={false}/>*/}
       {/* <AccountProfile role={'admin'} />*/}
        {/*<ListDemo/>*/}
       {/* <EventDemo/>*/}
        {/*<EventPropagation/>*/}
        {/*<Counter/>
        <br/>
        <Counter/>*/}
        {/*<ObjectState/>*/}
        {/*<StateList/>*/}
       {/* <ReconDemo/>*/}
        {/*<SamePosition/>*/}
        {/*<SamePositionPropertyChange/>*/}
        {/*<DifferentComponent/>*/}
       {/* <DifferntKey/>*/}


       {/* <WhyContext/>*/}
       {/* <ContextDemo/>*/}
       {/* <TodoWithContext/>*/}
       {/* <WhyRef/>*/}
      {/*  <FocusInput/>*/}
       {/* <CompRef/>*/}
        {/*<VideoPlayer/>*/}
        {/*<EffectDemo/>*/}
      {/*  <FetchTodo/>*/}
        {/*<CleanUp/>*/}
        {/*<FetchUser/>*/}
       {/*   <CounterWithReducer/>
        <TodoWithReducer/>*/}
       {/* <FilterableProductTableDemo/>*/}
        {/*<TabDemo/>*/}
       {/* <DataGridDemo/>*/}
       {/* <WhyHoc/>*/}
       {/* <HocDemo/>*/}
        {/*<WhyRenderProp/>*/}
       {/* <RenderProp/>*/}
        {/*<SimpleForm/>*/}
       {/* <ComplexForm/>*/}
        <CustomFormDemo/>
    </div>
  );
}
