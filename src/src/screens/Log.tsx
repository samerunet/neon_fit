// src/screens/Log.tsx (SDK 51)
import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	StyleSheet,
	TextInput,
	Alert,
	Modal,
	TouchableOpacity,
} from "react-native";
import { NeonCard, NeonButton, NeonTitle } from "@/components/Neon";
import { neon } from "@/theme";
import { fetchByBarcode } from "@/lib/openfoodfacts";
import { cleanScore } from "@/lib/cleanScore";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function Log() {
	const [barcode, setBarcode] = useState("737628064502"); // demo
	const [result, setResult] = useState<string | null>(null);
	const [scanOpen, setScanOpen] = useState(false);
	const [permission, requestPermission] = useCameraPermissions();

	useEffect(() => {
		if (!permission) requestPermission();
	}, [permission]);

	const handleLookup = async (code?: string) => {
		try {
			const data = await fetchByBarcode(code || barcode);
			const name = data.product?.product_name || "Unknown";
			const ingr = data.product?.ingredients_text || "";
			const score = cleanScore(ingr || "");
			setResult(`${name}\nScore: ${score.score}\n${score.issues.join("; ")}`);
		} catch (e: any) {
			Alert.alert("Lookup failed", e.message);
		}
	};

	return (
		<View style={{ padding: 16 }}>
			<NeonCard>
				<NeonTitle>Scan / Lookup</NeonTitle>
				<Text style={{ color: neon.sub, marginTop: 8 }}>
					Use your camera to scan a barcode or paste it below.
				</Text>
				<View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
					<TextInput
						value={barcode}
						onChangeText={setBarcode}
						style={styles.input}
						placeholder='barcode'
						placeholderTextColor='#7a88b6'
					/>
					<NeonButton
						title='Scan'
						onPress={() => setScanOpen(true)}
						variant='lime'
					/>
				</View>
				<NeonButton title='Lookup' onPress={() => handleLookup()} />
				{result && (
					<Text style={{ color: neon.text, marginTop: 12 }}>{result}</Text>
				)}
			</NeonCard>

			<Modal
				visible={scanOpen}
				animationType='slide'
				onRequestClose={() => setScanOpen(false)}
			>
				<View style={{ flex: 1, backgroundColor: "#000" }}>
					{permission?.granted ? (
						<CameraView
							style={{ flex: 1 }}
							facing='back'
							barcodeScannerSettings={{
								barcodeTypes: ["qr", "ean13", "ean8", "upc_a", "upc_e"],
							}}
							onBarcodeScanned={({ data }) => {
								setScanOpen(false);
								setBarcode(String(data));
								handleLookup(String(data));
							}}
						/>
					) : (
						<View
							style={{
								flex: 1,
								alignItems: "center",
								justifyContent: "center",
							}}
						>
							<Text style={{ color: "#fff" }}>Camera permission needed</Text>
							<TouchableOpacity
								onPress={requestPermission}
								style={{ marginTop: 12 }}
							>
								<Text
									style={{ color: "#fff", textDecorationLine: "underline" }}
								>
									Grant permission
								</Text>
							</TouchableOpacity>
						</View>
					)}
					<TouchableOpacity
						onPress={() => setScanOpen(false)}
						style={{
							position: "absolute",
							top: 40,
							right: 20,
							backgroundColor: "rgba(0,0,0,0.5)",
							padding: 10,
							borderRadius: 8,
						}}
					>
						<Text style={{ color: "#fff" }}>Close</Text>
					</TouchableOpacity>
				</View>
			</Modal>
		</View>
	);
}
const styles = StyleSheet.create({
	input: {
		flex: 1,
		backgroundColor: "#0C1022",
		borderRadius: 12,
		padding: 12,
		marginVertical: 12,
		color: "#D6E2FF",
		borderWidth: 1,
		borderColor: "rgba(0,240,255,0.15)",
	},
});
