import {
  clearAuthSession,
  getAuthSession,
  logoutApi,
  UserData,
} from "@/services/authService";
import { tabStyles } from "@/styles/tabStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfilScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadProfileSession() {
        const session = await getAuthSession();
        if (isActive) {
          setUser(session?.user ?? null);
          setToken(session?.token ?? null);
        }
      }

      loadProfileSession();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const handleLogout = () => {
    Alert.alert("Konfirmasi Keluar", "Apakah Anda yakin ingin keluar dari akun?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: async () => {
          try {
            setIsLoggingOut(true);
            if (token) {
              await logoutApi(token);
            }
            await clearAuthSession();
            router.replace("/login");
          } finally {
            setIsLoggingOut(false);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={tabStyles.screenContainer}
      contentContainerStyle={tabStyles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={tabStyles.card}>
        <View style={tabStyles.profileAvatar}>
          <Ionicons name="people" size={30} color="#2563EB" />
        </View>
        <Text style={tabStyles.sectionTitle}>
          {user?.nama || "Profil Pengguna"}
        </Text>
        <Text style={tabStyles.sectionSubtitle}>
          {user?.email || "Informasi akun aktif dan pengaturan sesi aplikasi Mobile 2."}
        </Text>

        {user && (
          <View style={{ marginTop: 16, gap: 10 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0",
              }}
            >
              <Text style={{ color: "#64748B", fontSize: 13 }}>Nama Lengkap</Text>
              <Text style={{ color: "#0F172A", fontWeight: "600", fontSize: 13 }}>
                {user.nama}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0",
              }}
            >
              <Text style={{ color: "#64748B", fontSize: 13 }}>Email</Text>
              <Text style={{ color: "#0F172A", fontWeight: "600", fontSize: 13 }}>
                {user.email}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingVertical: 8,
              }}
            >
              <Text style={{ color: "#64748B", fontSize: 13 }}>Nomor HP</Text>
              <Text style={{ color: "#0F172A", fontWeight: "600", fontSize: 13 }}>
                {user.no_hp || "-"}
              </Text>
            </View>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={tabStyles.logoutButton}
        activeOpacity={0.8}
        disabled={isLoggingOut}
        onPress={handleLogout}
      >
        {isLoggingOut ? (
          <ActivityIndicator size="small" color="#DC2626" />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={20} color="#DC2626" />
            <Text style={tabStyles.logoutButtonText}>Keluar dari Akun</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}