import { createElement } from 'react'
import { StyleSheet, View } from 'react-native'

export function VideoPlayer({ uri }: { uri: string }) {
  return (
    <View style={styles.wrap}>
      {createElement('video', {
        src: uri,
        controls: true,
        autoPlay: true,
        playsInline: true,
        style: { width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#000' },
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
})
