import React from "react";
import QuoteViewer from "./components/QuoteViewer";
import './App.css';

class App extends React.Component{
  constructor(props){
    super(props);
    this.state = {
      isActive: true
    };
  }
  render(){
    return(
      <div>
        <h1 style={{
          marginBottom: '30px'
        }}>Просмотр цитат</h1>
        {this.state.isActive ? (
          <div>
            <button onClick={() => this.setState({isActive: false})}>Скрыть цитаты</button>
            <QuoteViewer isActive={this.state.isActive} />
          </div>
          ) : <button onClick={() => this.setState({isActive: true})}>Показать цитаты</button> }


        {/* <button onClick={() => this.setState({isActive })}>{isActive ? 'Скрыть цитаты' : 'Показать цитаты'}</button> */}
      </div>
    );
  }
}

export default App;