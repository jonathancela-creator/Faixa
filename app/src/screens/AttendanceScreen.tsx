import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AttendanceRow, RequirementRow } from '../components/Rows';
import { Banner, Button, CheckCircle, Chip, Section, Toast, TopBar } from '../components/ui';
import { BeltBadge } from '../components/Belt';
import {
  academy, beltLabel, classSession, initialEvents, initiallyPresent, MarkEvent, requirements, Student, students,
} from '../data/mock';
import { shadow, size, T, useColors } from '../theme';

export type DemoState = 'ready' | 'loading' | 'empty' | 'error';

type ToastState = { message: string; undo?: () => void } | null;

let seq = 0;
const newId = () => `local-${Date.now()}-${seq++}`;

/** Estado actual de cada requisito a partir del historial de eventos (el último gana). */
function currentMarks(events: MarkEvent[], studentId: string) {
  const state = new Map<string, MarkEvent>();
  for (const e of events) if (e.studentId === studentId) state.set(e.requirementId, e);
  return state;
}

export function AttendanceScreen({ demo, offline, onRetry }: { demo: DemoState; offline: boolean; onRetry: () => void }) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const [present, setPresent] = useState(new Set(initiallyPresent));
  const [events, setEvents] = useState<MarkEvent[]>(initialEvents);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const [pending, setPending] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOffline = useRef(offline);

  const show = (t: ToastState) => {
    if (timer.current) clearTimeout(timer.current);
    setToast(t);
    timer.current = setTimeout(() => setToast(null), 5000);
  };

  // Al volver la conexión, lo guardado en el teléfono se sincroniza.
  useEffect(() => {
    if (wasOffline.current && !offline && pending > 0) {
      show({ message: `Synced ${pending} change${pending === 1 ? '' : 's'}.` });
      setPending(0);
    }
    wasOffline.current = offline;
  }, [offline]);

  const record = () => { if (offline) setPending((n) => n + 1); };

  const togglePresent = (s: Student) => {
    setPresent((prev) => {
      const next = new Set(prev);
      next.has(s.id) ? next.delete(s.id) : next.add(s.id);
      return next;
    });
    record();
  };

  const mark = (s: Student, reqId: string, kind: 'shown' | 'unshown'): void => {
    const e: MarkEvent = { id: newId(), studentId: s.id, requirementId: reqId, kind, at: new Date().toISOString(), today: true };
    setEvents((prev) => [...prev, e]);
    record();
    // Marcar implica que estuvo en clase.
    if (kind === 'shown' && !present.has(s.id)) setPresent((prev) => new Set(prev).add(s.id));
    const technique = requirements.find((r) => r.id === reqId)!.technique;
    if (kind === 'shown') {
      show({
        message: `${technique} marked shown for ${s.name.split(' ')[0]}`,
        undo: () => { mark(s, reqId, 'unshown'); setToast(null); },
      });
    } else {
      show({ message: `${technique} unmarked.` });
    }
  };

  const shownToday = (s: Student) =>
    [...currentMarks(events, s.id).values()].filter((e) => e.today && e.kind === 'shown').length;

  const metaFor = (s: Student) => {
    const n = shownToday(s);
    if (n > 0) return `${n} shown today`;
    return s.stripes === 0 ? 'No stripes yet' : `${s.stripes} stripe${s.stripes === 1 ? '' : 's'}`;
  };

  const open = students.find((s) => s.id === openId) ?? null;

  return (
    <View style={[styles.screen, { backgroundColor: c.colorBgCanvas, paddingTop: insets.top }]}>
      <TopBar title={classSession.title} />
      {offline && (
        <Banner
          title="No connection — saving on this phone"
          body={pending > 0
            ? `${pending} change${pending === 1 ? ' is' : 's are'} kept here. They sync when you’re back online.`
            : 'Everything you mark is kept here and syncs when you’re back online.'}
        />
      )}

      {demo === 'loading' && (
        <View style={styles.center}><ActivityIndicator color={c.colorFgSecondary} /><T v="bodySm" c="colorFgSecondary">Loading the class…</T></View>
      )}

      {demo === 'error' && (
        <View style={styles.center}>
          <T v="titleSm">Couldn’t load this class</T>
          <T v="bodySm" c="colorFgSecondary" style={styles.centerText}>
            Nothing you marked was lost. Check the connection and try again.
          </T>
          <View style={{ alignSelf: 'stretch' }}><Button kind="secondary" label="Try again" onPress={onRetry} /></View>
        </View>
      )}

      {demo === 'empty' && (
        <View style={styles.center}>
          <T v="titleSm">No students on this class yet</T>
          <T v="bodySm" c="colorFgSecondary" style={styles.centerText}>
            Add students from the academy on desktop. Attendance and marks show up here once they’re enrolled.
          </T>
        </View>
      )}

      {demo === 'ready' && (
        <ScrollView contentContainerStyle={{ paddingBottom: size.space96 }}>
          <Section>
            <View style={styles.head}>
              <T v="dataSm" c="colorFgSecondary">{`${classSession.when} · ${academy.name}`}</T>
              <T v="titleLg">{`${present.size} here`}</T>
            </View>
          </Section>
          <View style={{ borderTopWidth: size.strokeHairline, borderTopColor: c.colorBorderDefault }}>
            {students.map((s) => (
              <AttendanceRow
                key={s.id}
                student={s}
                present={present.has(s.id)}
                meta={metaFor(s)}
                onOpen={() => setOpenId(s.id)}
              />
            ))}
          </View>
        </ScrollView>
      )}

      {open && (
        <StudentSheet
          student={open}
          events={events}
          present={present.has(open.id)}
          onTogglePresent={() => togglePresent(open)}
          onMark={mark}
          onClose={() => setOpenId(null)}
        />
      )}

      {toast && (
        // Con la hoja abierta, el aviso va arriba: abajo taparía "Done".
        <View
          style={[styles.toastWrap, open ? { top: insets.top + size.touchComfortable + size.spaceSm } : { bottom: insets.bottom + size.spaceLg }]}
          pointerEvents="box-none"
        >
          <Toast message={toast.message} action={toast.undo ? 'Undo' : undefined} onAction={toast.undo} />
        </View>
      )}
    </View>
  );
}

function StudentSheet({
  student, events, present, onTogglePresent, onMark, onClose,
}: {
  student: Student; events: MarkEvent[]; present: boolean; onTogglePresent: () => void;
  onMark: (s: Student, reqId: string, kind: 'shown' | 'unshown') => void; onClose: () => void;
}) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const marks = currentMarks(events, student.id);
  const isShown = (id: string) => marks.get(id)?.kind === 'shown';
  const isToday = (id: string) => !!marks.get(id)?.today && isShown(id);

  // Abiertos = no demostrados antes de hoy. Lo marcado hoy se queda en la lista para poder deshacerlo.
  const openToday = (id: string) => !isShown(id) || isToday(id);
  const categories = useMemo(() => {
    const out: { name: string; open: number }[] = [];
    for (const r of requirements) {
      let cat = out.find((x) => x.name === r.category);
      if (!cat) out.push((cat = { name: r.category, open: 0 }));
      if (!isShown(r.id)) cat.open++;
    }
    return out;
  }, [events, student.id]);
  // Si hoy ya se le marcó algo, estuvo en clase: no se puede quitar la asistencia sin deshacer las marcas.
  const markedToday = requirements.some((r) => isToday(r.id));
  const [cat, setCat] = useState(() => categories.find((x) => x.open > 0)?.name ?? categories[0].name);

  const inCat = requirements.filter((r) => r.category === cat);
  const list = inCat.filter((r) => openToday(r.id));
  const already = inCat.filter((r) => isShown(r.id) && !isToday(r.id));

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: c.colorBgOverlay, opacity: 0.4 }]}
        onPress={onClose}
        accessibilityLabel="Close"
      />
      <View
        style={[styles.sheet, { backgroundColor: c.colorBgSurface, boxShadow: shadow.shadowLg, paddingBottom: insets.bottom + size.spaceLg }]}
        accessibilityViewIsModal
      >
        <View style={[styles.handle, { backgroundColor: c.colorBorderStrong }]} />
        <View style={{ gap: size.spaceSm }}>
          <T v="titleMd" accessibilityRole="header">{student.name}</T>
          <View style={styles.beltLine}>
            <BeltBadge belt={student.belt} />
            <T v="bodySm" c="colorFgSecondary">→</T>
            <BeltBadge belt={student.nextBelt} />
          </View>
        </View>

        <Pressable
          onPress={markedToday ? undefined : onTogglePresent}
          disabled={markedToday}
          style={[styles.checkIn, { borderColor: c.colorBorderDefault }]}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: present, disabled: markedToday }}
          accessibilityLabel="Here today"
        >
          <CheckCircle on={present} />
          <View style={{ flex: 1, gap: size.space2 }}>
            <T v="titleSm">Here today</T>
            <T v="bodySm" c="colorFgSecondary">
              {markedToday ? `Marked today, so ${student.name.split(' ')[0]} was here.` : present ? 'Checked in.' : 'Tap to check in.'}
            </T>
          </View>
        </Pressable>

        <T v="bodySm" c="colorFgSecondary">Tap a technique when you see {student.name.split(' ')[0]} do it.</T>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips} accessibilityRole="tablist">
          {categories.map((x) => (
            <Chip key={x.name} label={x.open ? `${x.name} · ${x.open}` : x.name} selected={x.name === cat} onPress={() => setCat(x.name)} />
          ))}
        </ScrollView>

        <ScrollView style={{ maxHeight: SHEET_LIST_MAX }}>
          {list.length > 0 ? (
            <>
              <T v="labelMd" c="colorFgSecondary" style={{ marginBottom: size.spaceXs }}>Still open</T>
              {list.map((r) => (
                <RequirementRow
                  key={r.id}
                  technique={r.technique}
                  category={`${r.category.replace(/s$/, '')} · ${r.required ? 'required' : 'optional'}`}
                  shown={isShown(r.id)}
                  shownToday={isToday(r.id)}
                  onPress={() => onMark(student, r.id, isShown(r.id) ? 'unshown' : 'shown')}
                />
              ))}
            </>
          ) : (
            <T v="bodySm" c="colorFgSecondary">Everything in {cat} is already shown.</T>
          )}
          {already.length > 0 && (
            <T v="bodySm" c="colorFgTertiary" style={{ marginTop: size.spaceMd }}>
              Already shown in {cat}: {already.map((r) => r.technique).join(', ')}
            </T>
          )}
        </ScrollView>

        <Button kind="secondary" label="Done" onPress={onClose} />
      </View>
    </View>
  );
}

// Alto máximo de la lista dentro de la hoja: deja ver la lista de la clase detrás.
const SHEET_LIST_MAX = 300;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  head: { gap: size.spaceXs, paddingTop: size.spaceSm, paddingBottom: size.spaceMd },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: size.spaceSm, padding: size.spaceXl },
  centerText: { textAlign: 'center', marginBottom: size.spaceMd },
  toastWrap: { position: 'absolute', left: size.spaceMd, right: size.spaceMd },
  sheet: {
    position: 'absolute', left: 0, right: 0, bottom: 0, gap: size.spaceMd,
    paddingHorizontal: size.spaceLg - size.spaceXs, paddingTop: size.spaceSm,
    borderTopLeftRadius: size.radiusXl, borderTopRightRadius: size.radiusXl,
  },
  handle: { alignSelf: 'center', width: size.size40, height: size.spaceXs, borderRadius: size.radiusFull },
  beltLine: { flexDirection: 'row', alignItems: 'center', gap: size.spaceSm },
  checkIn: {
    flexDirection: 'row', alignItems: 'center', gap: size.spaceMd, minHeight: size.touchLarge,
    paddingVertical: size.spaceSm, borderTopWidth: size.strokeHairline, borderBottomWidth: size.strokeHairline,
  },
  chips: { gap: size.spaceSm },
});
