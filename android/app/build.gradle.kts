plugins {
    id("com.android.application")
}

android {
    namespace = "com.brawlgame.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.brawlgame.app"
        minSdk = 21
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // Copiar web app a assets
    val webAppSource = rootProject.file("public")
    val syncWebApp by tasks.registering(Copy::class) {
        from(webAppSource)
        into(layout.projectDirectory.dir("src/main/assets"))
    }
    tasks.named("preBuild") { dependsOn(syncWebApp) }
}

dependencies {
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")
    implementation("com.google.android.material:material:1.10.0")
}
