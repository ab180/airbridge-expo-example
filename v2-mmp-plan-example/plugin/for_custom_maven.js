const { withProjectBuildGradle } = require('@expo/config-plugins');

const forCustomMaven = (expoConfig) => {
  expoConfig = withProjectBuildGradle(expoConfig, (config) => {
        var contentToAdd;
        if(config.modResults.language == 'groovy') {
            contentToAdd = `
allprojects {
    repositories {
        maven { url "https://sdk-download.airbridge.io/maven" }
    }
}
`;
        } else {
            contentToAdd =`
allprojects {
    repositories {
        maven("https://sdk-download.airbridge.io/maven")
    }
}
`;
        }

        if (!config.modResults.contents.includes(contentToAdd)) {
            config.modResults.contents += contentToAdd;
        }

        return config;
    });
  return expoConfig;
};

module.exports = forCustomMaven;