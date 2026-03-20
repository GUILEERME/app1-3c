import {Text, View, Button} from 'react-native'

export default function Paragraph(props){
    return(
        <View>
            <Text> {props.sobrenome} </Text>
            <Text> {props.cidade} </Text>
            <Button title="cadastrar"/>
        </View>
    )
}