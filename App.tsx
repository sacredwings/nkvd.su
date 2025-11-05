import React, { useState, useEffect, useRef } from 'react';
import { WebView } from 'react-native-webview';
import { Camera } from 'expo-camera';
import { View, Text, Platform, StyleSheet } from 'react-native'; // Добавьте View и другие необходимые компоненты

const MyWebViewComponent = () => {
    const webviewRef = useRef(null);
    const [hasPermission, setHasPermission] = useState(null);

    useEffect(() => {
        (async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        })();
    }, []);

    const handleMessage = async (event) => {
        const message = JSON.parse(event.nativeEvent.data);
        if (message.type === 'REQUEST_CAMERA_PERMISSION') {
            if (hasPermission === true) {
                // Отправляем сообщение обратно в WebView, что разрешение дано
                webviewRef.current.postMessage(JSON.stringify({ type: 'CAMERA_PERMISSION_GRANTED' }));

                // Важное замечание:  Невозможно напрямую передать MediaStream в WebView.
                // Вместо этого, вам нужно будет найти другой способ обмена видеоданными.
                // Возможные варианты:
                // 1.  Передача кадров в формате base64 (неэффективно, но работает).
                // 2.  Использование WebSockets для потоковой передачи данных.
                // 3.  Создание RTMP или HLS потока (более сложно).
                // 4. Отправка фотографии в формате URI.

                // Пример отправки тестового сообщения (замените реальной логикой):
                webviewRef.current.postMessage(JSON.stringify({ type: 'CAMERA_STREAM_AVAILABLE' }));
            } else {
                webviewRef.current.postMessage(JSON.stringify({ type: 'CAMERA_PERMISSION_DENIED' }));
            }
        }
    };

    if (hasPermission === null) {
        return <View />; // Или какой-то индикатор загрузки
    }
    if (hasPermission === false) {
        return <Text>No access to camera</Text>;
    }

    return (
        <WebView
            ref={webviewRef}
            source={{ uri: 'https://nkvd.su' }}
            onMessage={handleMessage}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            javaScriptEnabled={true}
        />
    );
};
export default MyWebViewComponent;