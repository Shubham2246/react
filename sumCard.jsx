function SumCard(props){
    function calculateSum(){
        props.setRes(props.a + props.b);

        // data flow from child to parent vako xaina, only state update vako xa
        

    }
return<>
    <p>a:{props.a}</p>
    <p>b:{props.b}</p>
    <button onClick={calculateSum}>Calc</button>
</>

}
export default SumCard;
