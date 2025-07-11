import React, { Component } from 'react'
import propTypes from 'prop-types'

import { View, Modal, Text, Button, StyleSheet } from 'react-native'

export default class MessageDialog extends Component {
    
    constructor(props) {
        super(props)

        this.state = {
            visible: false,
            value: ''
        }
    }

    show = () => {
        this.setState({ visible: true })
    }

    close = () => {
        this.setState({
            visible: false,
            value: ''
        })
    }

    render() {
        return (
            <Modal
                visible={this.state.visible}
                transparent={true}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text>{this.props.title}</Text>
                        <View style={{ margin: 4 }} />
                        <Text>{this.props.message}</Text>
                        <View style={{ margin: 4 }} />
                        <Button
                            title='ok'
                            titleColor='white'
                            onPress={() => this.close()} />
                    </View>
                </View>
            </Modal>
        )
    }
}

const styles = StyleSheet.create({
  centeredView: {
        flex: 1, 
        justifyContent: 'center', 
        alignContent: 'center', 
        backgroundColor: 'rgba(0, 0, 0, 0.5)'
    },
    modalView: {
        padding: 12,
        margin: 16,
        backgroundColor: 'white',
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    }, 
    h2: {
        fontWeight: '900',
        fontSize: 18,
    },
});

MessageDialog.propTypes = {
    title: propTypes.string.isRequired,
    message: propTypes.string.isRequired,
    accessibilityLabel: propTypes.string.isRequired
}
