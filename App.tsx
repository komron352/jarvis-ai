import React,{useState} from "react";
import {SafeAreaView,View,Text,TextInput,Pressable,ScrollView,StyleSheet,StatusBar,KeyboardAvoidingView,Platform} from "react-native";
type Msg={id:number;role:"assistant"|"user";text:string};
const C={bg:"#080A12",panel:"#111522",panel2:"#171D2D",purple:"#9B72F2",purple2:"#6C4BC3",text:"#F5F3FF",muted:"#9298AC",line:"#262D40"};
export default function App(){
 const [draft,setDraft]=useState("");
 const [messages,setMessages]=useState<Msg[]>([{id:1,role:"assistant",text:"Салом! Ман JARVIS ҳастам. Чӣ кор карда метавонам?"}]);
 const send=()=>{const v=draft.trim();if(!v)return;const id=Date.now();setMessages(m=>[...m,{id,role:"user",text:v},{id:id+1,role:"assistant",text:"Паёмат қабул шуд. Ҳоло ман дар ҳолати демо ҳастам. Пайвасти AI дар марҳилаи оянда илова мешавад."}]);setDraft("");};
 return <SafeAreaView style={s.safe}><StatusBar barStyle="light-content" backgroundColor={C.bg}/><KeyboardAvoidingView style={s.container} behavior={Platform.OS==="ios"?"padding":undefined}>
 <View style={s.header}><View><Text style={s.brand}>JARVIS <Text style={{color:C.purple}}>AI</Text></Text><Text style={s.sub}>PERSONAL INTELLIGENCE SYSTEM</Text></View><View style={s.online}><View style={s.dot}/><Text style={s.onlineText}>READY</Text></View></View>
 <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled"><View style={s.hero}><View style={s.orb1}><View style={s.orb2}><View style={s.orb3}><Text style={s.orbLetter}>J</Text></View></View></View><Text style={s.greeting}>Ман гӯш мекунам.</Text><Text style={s.hint}>Бо JARVIS суҳбатро оғоз кун</Text><View style={s.badge}><Text style={s.badgeText}>FIRST BUILD · DEMO MODE</Text></View></View>
 <View style={s.section}><Text style={s.sectionTitle}>Суҳбат</Text><Text style={s.meta}>{messages.length} паём</Text></View>
 {messages.map(m=><View key={m.id} style={[s.message,m.role==="user"?s.user:s.assistant]}><Text style={s.role}>{m.role==="user"?"ТУ":"JARVIS"}</Text><Text style={s.messageText}>{m.text}</Text></View>)}</ScrollView>
 <View style={s.bottom}><View style={s.composer}><TextInput value={draft} onChangeText={setDraft} placeholder="Ба JARVIS навис..." placeholderTextColor={C.muted} style={s.input} multiline/><Pressable onPress={send} style={s.send}><Text style={s.sendText}>↑</Text></Pressable></View><Text style={s.note}>Овоз ва пайвасти AI дар марҳилаи навбатӣ фаъол мешаванд.</Text></View>
 </KeyboardAvoidingView></SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},container:{flex:1,backgroundColor:C.bg},
 header:{paddingHorizontal:22,paddingTop:14,paddingBottom:18,borderBottomWidth:1,borderBottomColor:C.line,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
 brand:{color:C.text,fontSize:25,fontWeight:"800",letterSpacing:2},sub:{color:C.muted,fontSize:9,letterSpacing:2,marginTop:4},
 online:{flexDirection:"row",alignItems:"center",gap:7,borderWidth:1,borderColor:"#29483F",backgroundColor:"#10231F",paddingHorizontal:10,paddingVertical:7,borderRadius:20},
 dot:{width:7,height:7,borderRadius:4,backgroundColor:"#50D6A0"},onlineText:{color:"#79E2B8",fontSize:9,fontWeight:"700",letterSpacing:1},
 content:{paddingHorizontal:20,paddingBottom:24},hero:{alignItems:"center",paddingTop:30,paddingBottom:28},
 orb1:{width:174,height:174,borderRadius:90,borderWidth:1,borderColor:"#7254B8",alignItems:"center",justifyContent:"center",backgroundColor:"#17132A",elevation:12},
 orb2:{width:142,height:142,borderRadius:72,borderWidth:1,borderColor:"#A98AF4",alignItems:"center",justifyContent:"center",backgroundColor:"#21183B"},
 orb3:{width:108,height:108,borderRadius:55,alignItems:"center",justifyContent:"center",backgroundColor:"#39265F",borderWidth:2,borderColor:"#C0A7FF"},
 orbLetter:{color:"#FFF",fontSize:54,fontWeight:"300"},greeting:{color:C.text,fontSize:23,fontWeight:"700",marginTop:22},hint:{color:C.muted,fontSize:13,marginTop:7},
 badge:{marginTop:15,paddingHorizontal:12,paddingVertical:6,borderRadius:20,backgroundColor:"#211A35",borderWidth:1,borderColor:"#4B3975"},badgeText:{color:"#C4AEFF",fontSize:9,letterSpacing:1.4,fontWeight:"700"},
 section:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:12},sectionTitle:{color:C.text,fontSize:17,fontWeight:"700"},meta:{color:C.muted,fontSize:11},
 message:{padding:14,borderRadius:16,marginBottom:10,maxWidth:"90%"},assistant:{alignSelf:"flex-start",backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderTopLeftRadius:5},user:{alignSelf:"flex-end",backgroundColor:"#332451",borderWidth:1,borderColor:"#5A4386",borderTopRightRadius:5},
 role:{color:"#B69AF8",fontSize:9,fontWeight:"800",letterSpacing:1,marginBottom:6},messageText:{color:C.text,fontSize:14,lineHeight:21},
 bottom:{paddingHorizontal:16,paddingTop:12,paddingBottom:10,borderTopWidth:1,borderTopColor:C.line},composer:{flexDirection:"row",alignItems:"center",backgroundColor:C.panel2,borderRadius:18,borderWidth:1,borderColor:"#343B52",paddingLeft:15,paddingRight:7,minHeight:54},
 input:{flex:1,color:C.text,fontSize:14,maxHeight:90,paddingVertical:12},send:{width:40,height:40,borderRadius:13,backgroundColor:C.purple2,alignItems:"center",justifyContent:"center"},sendText:{color:"#FFF",fontSize:25,lineHeight:28,fontWeight:"600"},note:{color:C.muted,fontSize:10,textAlign:"center",marginTop:9}
});