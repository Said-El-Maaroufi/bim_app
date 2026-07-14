import { View, Button, StyleSheet, Text } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';

export default function App(){

  const [permission, requestPermission] = useCameraPermissions()
  const [msg, setMsg] = useState(null)


  const handelCamera = async() =>{
    try {
      const result = await requestPermission()
      if(!result.granted && result.canAskAgain){
        setMsg('accee non autoriser merci de repeter')
        return 
      }else{
        if(!result.canAskAgain){

          setMsg("merci d'activer le camera depuis les parametres")
          return 
        }
        
      }
    } catch (error) {
      setMsg(error)
      return 
    }
  } 


  setTimeout(() => {
    if(msg){
      setMsg(null)
    }
  }, 1000)

  
  



  if(!permission){
    return(
      <View style={styles.parent}>
        <Text style={{color: "red"}}>Chargement....</Text>
      </View>
    ) 
  }

  if(permission.granted){
    return (
      <View style={styles.parentCamera}>
        <CameraView  facing="back" style={styles.camera}>
      <View style={styles.overlay}>
            <View style={styles.scanTarget} />
            <Text style={styles.overlayText}>Placez le code-barres au centre</Text>
          </View>
        </CameraView>
      </View>
    )
  }
  




 
    return (
      <View style={styles.parent}>
        {
          msg && 
        <Text style={styles.alertText}>
          {msg}
        </Text>
      }

        <Text style={styles.message}>nous avons besoin l'autorisation</Text>
        <Button title="accorder l'autorisation" onPress={handelCamera}/>
      </View>
    );



}


const styles = StyleSheet.create({
  parent : {
    flex : 1,
    justifyContent : 'center',
    alignItems : "center"
  }, 
  parentCamera : {
    flex : 1,
    justifyContent : "center"
  },
  camera : {
    flex : 1


  }, 
  message : {
    textAlign : "center",
    paddingBottom : 10,
  },
  
  alertText: {
    color: '#CC0000',
    fontSize: 14,
    margin : 10
  }, 
  overlay : {
    flex : 1,
    justifyContent : "center",
    alignItems : "center",
    backgroundColor: 'rgba(0, 0, 0, 0.4)'
  },
  scanTarget : {
    width: 280,
    height: 150,
    borderWidth: 2,
    borderColor: '#00FF00',
    borderRadius: 12,
    backgroundColor: 'transparent'
  },
  overlayText : {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  }


  


  
})




