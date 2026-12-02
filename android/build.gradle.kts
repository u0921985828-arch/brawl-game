plugins {
    id("com.android.application") version "8.6.0" apply false
}

task("clean", Delete::class) {
    delete(rootProject.buildDir)
}
