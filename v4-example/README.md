# Airbridge Expo v4 Example

## How to run
### Step 1: Clone This Repository

1.  Open your terminal and navigate to the directory where you want to clone the eaxmple app.
2.  Execute the following command to clone the repository:
    ```bash
    git clone https://github.com/ab180/airbridge-expo-example
    ```

### Step 2: Install Airbridge SDK
Install airbridge-expo-sdk, airbridge-react-native-sdk using npm.
    ```bash
    npm install --save airbridge-expo-sdk
    npm install --save airbridge-react-native-sdk
    ```

## Test guide

### Sending Events
How to send events**
Click `Send Event` button to send event

**Check on Real-time Logs**
<img src="./../screenshot/Screenshot_track_event_log.png"  width="1000">

Event information sent from the Airbridge SDK should be seen in the "Airbridge dashboard → `Raw Data` → `App Real-time Log`" tab.

### Deeplink settings
To set up a deep link, refer to the [Set up deep linking](https://help.airbridge.io/en/developers/expo-sdk-v4#set-up-deep-linking) link