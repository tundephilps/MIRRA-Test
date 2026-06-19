import React from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";

export default function CustomTabBar({ state, navigation }) {
  if (!state || !state.routes) {
    return (
      <View style={styles.outerContainer}>
        <BlurView intensity={25} tint="dark" style={styles.tabBarContainer} />
      </View>
    );
  }

  // Define tab icons dynamically to map cleanly over the index state
  const tabIcons = [
    { type: "avatar", hasTextBadge: true },
    { type: "icon", name: "people", size: 24 },
    { type: "icon", name: "paper-plane", size: 22, style: styles.planeIconFix },
    { type: "icon", name: "chatbubble", size: 22, hasTextBadge: true },
    { type: "icon", name: "search", size: 22 },
  ];

  return (
    <View style={styles.outerContainer}>
      <BlurView intensity={25} tint="dark" style={styles.tabBarContainer}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const iconConfig = tabIcons[index] || {
            type: "icon",
            name: "search",
            size: 22,
          };

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={isFocused ? styles.tabItemActive : styles.tabItem}
              onPress={onPress}
              activeOpacity={0.7}
            >
              {iconConfig.type === "avatar" ? (
                <View style={styles.avatarWrapper}>
                  <Image
                    source={{
                      uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100",
                    }}
                    style={styles.avatar}
                  />
                  <View style={styles.badgeContainer}>
                    <View style={styles.badgeGlow} />
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>2</Text>
                    </View>
                  </View>
                </View>
              ) : (
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name={iconConfig.name}
                    size={iconConfig.size}
                    color={isFocused ? "#fff" : "#666"}
                    style={iconConfig.style}
                  />
                  {index < 4 && (
                    <View style={styles.badgeContainer}>
                      <View style={styles.badgeGlow} />
                      <View style={styles.badge}>
                        {iconConfig.hasTextBadge ? (
                          <Text style={styles.badgeText}>2</Text>
                        ) : (
                          <Text style={styles.badgeText}>1</Text>
                        )}
                      </View>
                    </View>
                  )}
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: "absolute",
    bottom: 24,
    left: 12,
    right: 12,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  tabBarContainer: {
    flexDirection: "row",
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(20, 20, 20, 0.85)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    overflow: "hidden",
  },
  tabItem: {
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    width: 70,
  },
  tabItemActive: {
    width: 70,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255, 255, 255, 0.07)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  avatarWrapper: {
    width: 34,
    height: 34,
    position: "relative",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#333",
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
  },
  planeIconFix: {
    transform: [{ rotate: "15deg" }],
    marginLeft: -2,
  },
  badgeContainer: {
    position: "absolute",
    top: -5,
    right: -7,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeGlow: {
    position: "absolute",
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#CCFF00",
    opacity: 0.4,
    transform: [{ scale: 1.4 }],
  },
  badge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#CCFF00",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#000",
    lineHeight: 11,
  },
});
