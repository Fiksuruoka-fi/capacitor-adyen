// swift-tools-version: 5.9
import PackageDescription

let package = Package(
  name: "FoodelloCapacitorAdyen",
  platforms: [.iOS(.v16)],
  products: [
    .library(
      name: "FoodelloCapacitorAdyen",
      targets: ["AdyenPlugin"])
  ],
  dependencies: [
    .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0"),
    .package(url: "https://github.com/Adyen/adyen-ios.git", .upToNextMajor(from: "5.28.0")),
  ],
  targets: [
    .target(
      name: "AdyenPlugin",
      dependencies: [
        .product(name: "Capacitor", package: "capacitor"),
        .product(name: "Adyen", package: "adyen-ios"),
        .product(name: "AdyenComponents", package: "adyen-ios"),
        .product(name: "AdyenCard", package: "adyen-ios"),
      ],
      path: "ios/Sources/AdyenPlugin"),
    .testTarget(
      name: "AdyenPluginTests",
      dependencies: ["AdyenPlugin"],
      path: "ios/Tests/AdyenPluginTests"),
  ]
)
