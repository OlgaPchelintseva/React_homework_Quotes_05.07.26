import React from "react";
import { arrayOfQuotes } from '../ArrayOfQuotes';

class QuoteViewer extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            currentQuote: arrayOfQuotes[Math.floor(Math.random() * arrayOfQuotes.length)]
        }
        this.handleQuoteSwitching = this.handleQuoteSwitching.bind(this);
    }

    componentDidMount(){
        if (this.props.isActive){console.log('Компонент QuoteViewer смонтирован')}
    }

    handleQuoteSwitching(){
        this.setState({ currentQuote: arrayOfQuotes[Math.floor(Math.random() * arrayOfQuotes.length)]});
    }

    componentWillUnmount(){
        console.log('Компонент QuoteViewer размонтирован')
    }

    shouldComponentUpdate(nextProps, nextState){
        return(nextProps.isActive !== this.props.isActive || nextState.currentQuote.id !== this.state.currentQuote.id);
    }

    componentDidUpdate(prevProps, prevState){
        console.log('Компонент QuoteViewer обновлен')
    }

    render(){
        const {currentQuote} = this.state;
        if (this.props.isActive){
            return(
                <div>
                    <p style={{
                        padding: '30px',
                        fontStyle: 'italic'
                    }}>{currentQuote.quote}</p>
                    <button onClick={this.handleQuoteSwitching}>Следующая цитата</button>
                </div>
            );
        }
    }
}

export default QuoteViewer;