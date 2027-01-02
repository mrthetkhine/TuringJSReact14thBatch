'use client';
import type { Metadata } from "next";
import { Counter } from "./components/counter/Counter";
import Greet from "@/app/components/Greet";
import StateDemo from "@/app/components/StateDemo";
import SimpleForm from "@/app/components/SimpleForm";
import Container from "@/app/components/Container";
import ContainerTwo from "@/app/components/ContainerTwo";
import TodoWithRedux from "@/app/components/todo/TodoWithRedux";
import TodoEntry from "@/app/components/todo/TodoEntry";
import TodoCount from "@/app/components/todo/TodoCount";


export default function IndexPage() {
  return (<div>
   {/* <Counter />*/}
    {/*<Greet message={"Hello"}/>
    <StateDemo/>*/}
   {/* <SimpleForm/>*/}
    {/*<Container child={<h1>Normal Element</h1>}>

    </Container>
    <Container child={<Greet message={"Hello"}/>}>

    </Container>*/}
    {/*<Container child={"Hello"}>

    </Container>
    <ContainerTwo child={<Greet message={"Hello"}/>}>

    </ContainerTwo>*/}
    {/*<ContainerTwo child={"Hello"}>

    </ContainerTwo>*/}
    <h1>Home Page</h1>
    <TodoCount/>
    <TodoEntry/>
    <TodoWithRedux/>
  </div>) ;
}


