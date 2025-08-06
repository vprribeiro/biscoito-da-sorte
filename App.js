import React, {useState} from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function App() {
  const [img, setImg] = useState(require('./src/biscoito.png'));
  const [textoFrase, setTextoFrase] = useState('');
   const [biscoitoQuebrado, setBiscoitoQuebrado] = useState(false);
  
  let frases = [
    'A sorte favorece a mente preparada.',
    'A persistência é o caminho do êxito.',
    'A vida trará coisas boas se tiver paciência.',
    'Você será muito feliz ainda.',
    'Faça o que você ama e nunca terá que trabalhar um dia na sua vida.',
    'Acredite em milagres, mas não dependa deles.',
    'A vida é feita de escolhas, faça as suas com sabedoria.',
    'A felicidade não é algo pronto. Ela vem de suas próprias ações.',
    'A única maneira de fazer um excelente trabalho é amar o que você faz.',
    'A vida é 10% o que acontece com você e 90% como você reage a isso.',
    'Acredite que você pode e você já está no meio do caminho.',
    'Siga os bons e aprenda com eles.',
    'O bom senso vale mais do que muito conhecimento.',
    'O riso é a menor distância entre duas pessoas.',
    'Deixe de lado a preocupação e seja feliz.',
    'A maior barreira para o sucesso é o medo do fracasso.',
  ];
  
  function quebrarBiscoito() {
    setImg(require('./src/biscoitoAberto.png'));
    let numeroAleatorio = (Math.floor(Math.random() * frases.length))
    setTextoFrase(`"${frases[numeroAleatorio]}"`)
    setBiscoitoQuebrado(true);
  }

function reiniciarBiscoito() {
  setImg(require('./src/biscoito.png'));
  setTextoFrase('');
  setBiscoitoQuebrado(false);
}
  return (
    <View style={styles.container}>
      
      <Image 
        source={img}
        style={styles.img}
      />
      <Text style={styles.textoFrase}>{textoFrase}</Text>

      {!biscoitoQuebrado && (
        <TouchableOpacity style={styles.botao} onPress={quebrarBiscoito}>
          <View style={styles.botaoView}>
            <Text style={styles.botaoText}>
              Quebrar Biscoito
            </Text>
          </View>
        </TouchableOpacity>
       )}   
       
      <TouchableOpacity style={[styles.botao, {marginTop: 15, borderColor: '#121212'}]} onPress={reiniciarBiscoito}>
        <View style={styles.botaoView}>
          <Text style={[styles.botaoText , {color: '#121212'}]}>
            Reiniciar Biscoito
          </Text>
        </View>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  img:{
    width:200,
    height:200,
  },
  textoFrase:{
    fontSize:20,
    color:'#dd7b22',
    margin:30,
    fontStyle:'italic',
    textAlign:'center'
  },
  botao:{
    width:230,
    height:50,
    borderWidth: 2,
    borderRadius: 25,
    borderColor:'#dd7b22',
  },
  botaoView:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  botaoText:{
    fontSize:17,
    fontWeight: 'bold',
    color:'#dd7b22',
  }
})