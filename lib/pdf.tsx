import { Document, Page, Text, View, StyleSheet, renderToBuffer } from "@react-pdf/renderer";
import type { MembershipApplication } from "@prisma/client";

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 11 },
  title: { fontSize: 18, marginBottom: 12 },
  row: { marginBottom: 6 },
  label: { fontWeight: 700 }
});

function AppPdf({ application }: { application: MembershipApplication }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Mitgliedsantrag - Frankenwaldverein</Text>
        <View style={styles.row}><Text><Text style={styles.label}>Antrags-ID:</Text> {application.id}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>Name:</Text> {application.fullName}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>Adresse:</Text> {application.street}, {application.postalCode} {application.city}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>E-Mail:</Text> {application.email}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>Mitgliedsart:</Text> {application.membershipType}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>Zahlart:</Text> {application.paymentMethod}</Text></View>
        <View style={styles.row}><Text><Text style={styles.label}>Einwilligung:</Text> {application.privacyVersion} am {application.consentTimestamp.toISOString()}</Text></View>
      </Page>
    </Document>
  );
}

export async function createApplicationPdf(application: MembershipApplication) {
  return renderToBuffer(<AppPdf application={application} />);
}
